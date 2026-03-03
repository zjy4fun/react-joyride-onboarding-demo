import { useEffect, useMemo, useState } from 'react'
import Joyride, { EVENTS, STATUS } from 'react-joyride'
import './App.css'

const steps = [
  {
    target: '.cta-button',
    title: 'Create your first project',
    content: 'Click here to bootstrap a new project workspace with defaults.',
    placement: 'bottom',
  },
  {
    target: '.templates-card',
    title: 'Pick a template',
    content: 'Choose a starter template to save setup time and keep structure consistent.',
    placement: 'right',
  },
  {
    target: '.publish-card',
    title: 'Publish in one step',
    content: 'When ready, publish your work and share it with your team instantly.',
    placement: 'left',
  },
]

function App() {
  const [run, setRun] = useState(true)
  const [stepIndex, setStepIndex] = useState(0)
  const [targetRect, setTargetRect] = useState(null)

  const activeStep = useMemo(() => steps[stepIndex], [stepIndex])

  useEffect(() => {
    const updateTargetRect = () => {
      if (!activeStep?.target) return
      const el = document.querySelector(activeStep.target)
      if (el) {
        const rect = el.getBoundingClientRect()
        setTargetRect(rect)
      }
    }

    updateTargetRect()
    window.addEventListener('resize', updateTargetRect)
    window.addEventListener('scroll', updateTargetRect, true)

    return () => {
      window.removeEventListener('resize', updateTargetRect)
      window.removeEventListener('scroll', updateTargetRect, true)
    }
  }, [activeStep])

  const handleJoyrideCallback = (data) => {
    const { status, type, index } = data

    if ([STATUS.FINISHED, STATUS.SKIPPED].includes(status)) {
      setRun(false)
      return
    }

    if (type === EVENTS.STEP_AFTER || type === EVENTS.TARGET_NOT_FOUND) {
      setStepIndex(index + 1)
    }

    if (type === EVENTS.TOUR_START) {
      setStepIndex(0)
    }
  }

  return (
    <main className="app">
      <Joyride
        callback={handleJoyrideCallback}
        continuous
        disableScrolling={false}
        hideCloseButton={false}
        run={run}
        scrollToFirstStep
        showProgress
        showSkipButton
        stepIndex={stepIndex}
        steps={steps}
        styles={{
          options: {
            primaryColor: '#2563eb',
            zIndex: 2000,
            width: 360,
          },
          tooltip: {
            borderRadius: 12,
          },
          spotlight: {
            borderRadius: 14,
            boxShadow: '0 0 0 4px rgba(59,130,246,0.35)',
          },
        }}
      />

      {run && targetRect && (
        <>
          <div
            className="pointer"
            style={{
              left: `${targetRect.left + targetRect.width / 2}px`,
              top: `${Math.max(16, targetRect.top - 42)}px`,
            }}
            aria-hidden="true"
          />
          <div
            className="hover-card"
            style={{
              left: `${Math.min(window.innerWidth - 280, targetRect.left)}px`,
              top: `${targetRect.bottom + 12}px`,
            }}
            role="note"
            aria-live="polite"
          >
            <strong>{activeStep?.title}</strong>
            <p>{activeStep?.content}</p>
          </div>
        </>
      )}

      <header className="hero">
        <p className="badge">React Joyride Demo</p>
        <h1>Onboard new users with clear guided steps</h1>
        <p className="subtitle">
          This demo combines spotlight focus, a pointer arrow, and a hover-style teaching popover.
        </p>
      </header>

      <section className="panel">
        <button className="cta-button">Create Project</button>

        <div className="grid">
          <article className="card templates-card">
            <h3>Templates</h3>
            <p>Kickstart with curated starter templates for common project types.</p>
          </article>

          <article className="card publish-card">
            <h3>Publish</h3>
            <p>Ship your project to production and share the link with collaborators.</p>
          </article>
        </div>
      </section>

      <div className="actions">
        <button
          className="restart"
          onClick={() => {
            setStepIndex(0)
            setRun(false)
            setTimeout(() => setRun(true), 0)
          }}
        >
          Restart Tour
        </button>
      </div>
    </main>
  )
}

export default App

**Extend the working `Runner` with priorities, retries and pauses**, and write two plans for retries, `FixedRetry` and `DoublingRetry`. The code in your editor already runs jobs one by one, in the order they came.

Two interfaces are given. `Job` has `run(attempt)`: does the work and returns `true` when it succeeded; `attempt` is 1 for the first run of this job, then 2, 3 and so on. `RetryPlan` has `waitAfter(attempt)`: how many ticks to wait after this attempt failed, or `-1` to give up.

- `FixedRetry(times, wait)`: after each of the first `times` attempts wait `wait` ticks, then give up.
- `DoublingRetry(times, first)`: the same, but the wait is `first` after attempt 1 and doubles with each attempt.

**One plan object may serve many jobs.** The program has a plan of its own, `ZigzagRetry`.

`Runner()` has a clock that begins at 0. No threads are needed.

- `submit(id, job, priority, plan)` returns `false` when the id was ever used. The job can run from the next tick on.
- `tick()` moves the clock by 1, then runs **at most one** job that can run: the highest priority first, among equals the one submitted first, also when it is a retry. It returns the job's id, or an empty text. When an attempt fails at clock `t` and the plan says wait `w`, the job can run again from clock `t + 1 + w`.
- `pause(id)` keeps one job from running; `false` when it is unknown, over or already paused. `resume(id)` ends that; `false` when the job is not paused. A paused job's waiting time goes on.
- `pauseAll()` stops the runner, `resumeAll()` starts it; `false` when it is so already. While stopped, `tick()` moves the clock and runs nothing. Jobs paused by `pause` stay paused after `resumeAll()`.
- `state(id)` returns the first word that fits: `unknown`, `done`, `failed` (given up), `paused` (by `pause`), `waiting` (cannot run on the next tick yet), `ready`.
- `ready()` returns the ids of all jobs in state `ready`, in the order they would run, also while the runner is stopped.

A job may call `submit` on the runner while it runs.

In Python the methods are `wait_after`, `pause_all` and `resume_all`.

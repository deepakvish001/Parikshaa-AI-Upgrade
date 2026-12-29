**Write the class `Scheduler`**, which runs jobs when their time has come. It never looks at the real time: it asks a clock that it is given.

- `Scheduler(clock)`: `clock.now()` returns the time in whole seconds. Only the program moves the clock.
- `after(delay, job)` plans `job`, a function without arguments, for `now + delay` and returns its ticket. Tickets are `1, 2, 3, …`, shared by `after` and `every`.
- `every(period, job)` plans a job that comes again and again: first at `now + period`, then always `period` after the time it **was due**, not after the time it was run. It keeps its one ticket.
- `cancel(ticket)` returns `True` if that job is still planned, and then it never starts again. Otherwise it returns `False`: unknown, already cancelled, or a single job that has already **started**. A job of `every` is always planned until it is cancelled, also while it runs.
- `next_due()` returns the due time of the earliest planned job, or `None` if nothing is planned.
- `run_due()` runs, one after the other, the planned jobs whose due time is not after `clock.now()`: the earliest due time first, at equal times the smaller ticket. It returns how many it started.
  - What a job changes counts at once: a job planned with delay `0` still runs in the same `run_due()`, a cancelled one does not.
  - If the clock has jumped far, a job of `every` runs once for each time it was due.
  - A job that raises counts as run, and the others go on.

**While a job runs, other threads may call every method, `run_due()` too, and must get their answer before the job ends.** No planned time of a job may be run twice. If a call has to wait for the job, the program prints `STUCK`.

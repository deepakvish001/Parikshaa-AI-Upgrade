The signal cabin of a small railway station plans its jobs on a clock of its own. The clock starts at `0` and moves only when you are told to run it.

**Write the class `Scheduler`:**
- `now()` gives the time of the clock.
- `schedule(id, delay, priority, fn)` plans `fn` for the time `now() + delay`. If a task with the same `id` is still waiting, the new one **replaces** it.
- `cancel(id)` removes the waiting task with that `id` and returns `true`; if none is waiting it returns `false`.
- `runUntil(t)` runs, one at a time, every waiting task that is due at time `t` or earlier, and then sets the clock to `t`.

The next task to run is the one with the **earliest due time**; among those the **higher priority**; among those the one whose `schedule` call was **earlier** (a replacement counts as a new call).

While a task runs, `now()` is its due time. A task may call `schedule` and `cancel`, and this changes what runs next, in the same `runUntil` too. A running task is no longer waiting. The tasks themselves are written for you.

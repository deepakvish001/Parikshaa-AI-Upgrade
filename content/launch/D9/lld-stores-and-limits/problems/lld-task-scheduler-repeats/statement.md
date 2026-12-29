**Write the class `Scheduler`**, which runs jobs on time, the important ones first, and lets tasks wait for others.

The program's jobs implement the given interface `Job`: `run(now)` returns true when the work went well, otherwise false.

`Scheduler()` starts empty:

- `add(name, priority, start, every, job)` adds a task that is due at time `start`. With `every` = `0` it runs once, otherwise again and again. Returns true, or false when the name is taken; then nothing changes. A task keeps its name after its last run, until it is cancelled.
- `runAfter(name, other)`: task `name` cannot run before `other` has gone well at least once. If that has happened already, there is nothing to wait for. Returns false and changes nothing when one of the names is unknown, or when the tasks would wait for each other **in a circle**, also a long one or a task for itself. Otherwise returns true, also for the same pair again. All these links count for the circle, even when `other` has already gone well.
- `cancel(name)` removes a task. Those that waited for it no longer do. Returns true, or false when the name is unknown.
- `runDue(now)` runs tasks one after another until none can run, and returns their names in the order they ran.

A task **can run** when its due time is `now` or earlier and nothing it waits for is still missing. Of the tasks that can run, take the one with the highest priority, then the earliest due time, then the one added first. **Choose anew after every run**, because a task that waited may be free now.

After a run, good or bad, a task with `every` = `0` is finished. Any other is due again at `now + every`, however late it was. A task that once went well stays so, even if a later run fails.

A job may call `add` on this scheduler while it runs; the new task takes part in the same `runDue`.

In Python: `run_after`, `run_due`.

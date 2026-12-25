A library help desk does one task at a time. Where each start falls among the other callbacks of the program matters.

**Write `function makeDesk()`** that returns `{ add(task, urgent) }`. `task` is an `async` function. `add` returns a promise that settles like the task: same value, or same error.

- At most one task runs at a time. A task runs from its call until its promise settles.
- Waiting urgent tasks go before waiting normal ones; inside each kind, first added goes first. Choose **at the moment of starting**.
- The desk is **idle** when nothing runs, waits or is about to start. An `add` on an idle desk never starts the task inside `add`: it starts in a microtask queued by that `add` (`queueMicrotask`).
- After a task settles with others waiting, the desk rests: the next one starts in a `setTimeout(start, 0)` set then. With nobody waiting, the desk is idle at once, before the task's promise is given its result.
- A failed task does not stop the desk.

The program around your function plays a script: it adds tasks, logs, and queues microtasks and timers.

A festival has a generator that gives `units` units of power. Each stall job needs `size` units while it runs.

**Write `function runStalls(jobs, units)`.** Each job is `{ size, run }`, and `run()` starts it and returns a promise. A broken job may also `throw` straight away inside `run()`.

- Jobs start **strictly in the given order**. The next job starts as soon as enough units are free. A smaller job behind it must not jump ahead.
- Never use more than `units` units at once. A job frees its units when its promise settles, well or badly. A job that throws uses none.
- Return a promise of an array in the **order of the jobs**: `{ ok: true, value }` or `{ ok: false, error }`, where `error` is the error's message.
- One failed job does not stop the others. With no jobs, the array is empty.

The program around your function makes the jobs, logs each start with its time and prints the results.

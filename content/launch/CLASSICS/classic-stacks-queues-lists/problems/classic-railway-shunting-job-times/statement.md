A railway yard has one shunting engine and `n` kinds of job, numbered `0` to `n - 1`. A job can be interrupted: while it runs, another job (even one of the same kind) may start. The first job waits until the new one ends, and then goes on.

The log has `m` lines. `id start t` means job `id` begins at the **start** of minute `t`. `id end t` means it finishes at the **end** of minute `t`. So a job that starts and ends at minute `5` took 1 minute.

**For each kind of job, find how many minutes the engine spent on it itself**, not counting the minutes of jobs that interrupted it. Minutes when no job is running belong to nobody.

Write the function `selfTimes(n, ids, kinds, times)` (in Python and C: `self_times`), where `kinds[i]` says whether line `i` is a start.

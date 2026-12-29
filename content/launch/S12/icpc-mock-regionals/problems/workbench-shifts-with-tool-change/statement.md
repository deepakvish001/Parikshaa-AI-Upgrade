**Find the fewest workers needed to finish all `n` tasks.**

- Workers stand one after another on a line, and the gadget passes each of them once. Every worker has `C` seconds with it.
- Task `i` takes `t_i` seconds and uses tool `g_i`. Each task is done once, fully, by one worker.
- A worker does their tasks one at a time, in any order they like.
- When a task uses a different tool from the task **done just before by the same worker**, `s` seconds are first lost to change it. A worker's first task needs no change.
- There are `m` rules `x y`: task `x` must be finished before task `y` starts. So `y` goes to the same worker (after `x`) or to a later worker.

Write the function `fewestWorkers(n, C, s, t, tool, rules)` (in Python and C: `fewest_workers`).

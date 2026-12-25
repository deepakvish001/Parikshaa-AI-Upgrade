A gadget is assembled by doing `n` tasks. Workers stand one after another on a line, and the gadget passes each of them once. Every worker has `C` seconds with it.

Task `i` takes `t_i` seconds and uses tool `g_i`. Each task is done once, fully, by one worker. A worker does his tasks one at a time, in any order he likes. When a task uses a different tool from the task **he did just before**, he first loses `s` seconds to change it. His first task needs no change.

There are `m` rules `x y`: task `x` must be finished before task `y` starts. So `y` goes to the same worker (after `x`) or to a later worker.

**Find the fewest workers needed to finish all tasks.**

Write the function `fewestWorkers(n, C, s, t, tool, rules)` (in Python and C: `fewest_workers`).

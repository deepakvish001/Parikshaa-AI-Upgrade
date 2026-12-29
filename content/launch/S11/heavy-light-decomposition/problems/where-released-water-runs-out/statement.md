`n` junctions form a tree, headworks at junction `1`. Every other junction `i` has a canal to `parent[i]`. Junction `i` needs `need[i]` units of water.

When `w` units are released at `u` towards `v`, the water follows the only route. Each junction on it, from `u` to `v` including both, takes its full need from what is left. Queries:

- `1 u v w`: **print the first junction on the way that cannot get its full need**, or `0` if all can. Nothing is stored: needs do not change.
- `2 u x`: a drought. Every junction in the subtree of `u` (`u` and all junctions below it, away from the headworks) now needs `x` units more.

Write the function `waterRunsOut(n, parent, need, queries)` (in Python and C: `water_runs_out`) that returns the answers of the type 1 queries in order.

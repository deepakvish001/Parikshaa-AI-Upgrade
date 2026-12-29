Count the walks of exactly `L` paths from `s` to `t` that visit plot `w` at least once.

There are `n` plots joined by `m` one-way paths. A path goes from plot `u` to plot `v`. There may be several paths with the same ends, and a path may lead back to its own plot.

A walk starts at `s`, takes **exactly `L` paths** and ends at `t`. Plots and paths may repeat. It is good if it is on plot `w` **at least once**, the start and the end included.

**Return the number of good walks modulo `1000000007`.** Two walks are different if their lists of paths differ.

Write the function `countWalks(n, edges, L, s, t, w)` (in Python and C: `count_walks`).

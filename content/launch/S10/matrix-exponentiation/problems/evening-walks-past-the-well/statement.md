A farm has `n` land plots joined by `m` one-way paths. A path goes from plot `u` to plot `v`. There may be several paths with the same ends, and a path may lead back to its own plot.

Each evening Dadi starts at plot `s` and takes **exactly `L` paths**, one after another, ending at plot `t`. She may visit a plot or use a path many times. Her walk is good if she stands on the plot `w`, the one with the old well, **at least once**, the start and the end included.

**Count the good walks, modulo `1000000007`.** Two walks are different if their lists of paths differ.

Write the function `countWalks(n, edges, L, s, t, w)` (in Python and C: `count_walks`) that returns the count.

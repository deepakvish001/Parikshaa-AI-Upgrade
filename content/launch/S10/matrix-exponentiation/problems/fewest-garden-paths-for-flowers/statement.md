Find the smallest number of paths to walk from plot `1` to collect at least `target` flowers.

There are `k` plots and `m` one-way paths. Path `u v w` leads from plot `u` to plot `v`, and every walk along it gives `w` flowers (they grow back at once). Any path may be used any number of times. Every plot has at least one path leaving it.

**Return the smallest number of paths needed to reach `target` in total**, or `-1` if no walk of any length can.

Write the function `fewestPaths(k, paths, target)` (in Python and C: `fewest_paths`).

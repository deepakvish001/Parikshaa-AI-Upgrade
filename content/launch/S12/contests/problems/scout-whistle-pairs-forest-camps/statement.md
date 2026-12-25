There are `n` camps in a forest, joined by `n - 1` paths so that you can walk from any camp to any other. Each path has a length in steps. The distance between two camps is the total length of the paths on the only route between them.

One scout sits at every camp. The whistle of the scout at camp `i` carries `r[i]` steps: it is heard at every camp at distance `r[i]` or less, along the paths.

Two scouts can **signal each other** only if **each** of them hears the other's whistle.

**Count the pairs of scouts that can signal each other.** A pair is counted once.

Write the function `countPairs(n, r, edges)` (in Python and C: `count_pairs`) that returns the count. Each edge is `(u, v, w)`: a path of length `w` between camps `u` and `v`.

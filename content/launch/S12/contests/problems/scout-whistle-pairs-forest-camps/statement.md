**Count the pairs of scouts that can signal each other.** A pair is counted once.

- There are `n` camps joined by `n - 1` paths, so you can walk from any camp to any other. Each path has a length in steps.
- The distance between two camps is the total length of the paths on the only route between them.
- One scout sits at every camp. The whistle of the scout at camp `i` is heard at every camp at distance `r[i]` or less.
- Two scouts can **signal each other** only if **each** of them hears the other's whistle.

Write the function `countPairs(n, r, edges)` (in Python and C: `count_pairs`) that returns the count. Each edge is `(u, v, w)`: a path of length `w` between camps `u` and `v`.

Count the walks that are at bed `k` at minute `n` and never cross a bell ring in the middle of a path.

There are `k` flower beds joined by `e` one-way paths. Path `u v w` leads from bed `u` to bed `v` and takes exactly `w` minutes. You start at bed `1` at minute `0` and never wait: on reaching a bed you start the next path at once.

A bell rings at minutes `m`, `2m`, `3m`, and so on. **At every ring you must be standing at a bed**, so no path may be only partly walked then. Reaching a bed exactly at a ring is allowed.

**Return the number of walks modulo `1000000007`.** Two walks are different if some path in them is different (two listed paths are different even if they look the same).

Write the function `bellWalks(k, paths, n, m)` (in Python and C: `bell_walks`).

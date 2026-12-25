The temple garden has `k` flower beds joined by `e` one-way paths. Path `u v w` leads from bed `u` to bed `v` and takes exactly `w` minutes. A devotee starts at bed `1` at minute `0` and never waits: the moment she reaches a bed, she starts her next path.

The temple bell rings at minutes `m`, `2m`, `3m`, and so on. **At every ring she must be standing at a bed**, so no path may be only partly walked at that moment. Reaching a bed exactly at a ring is allowed.

**Count the walks in which she is at bed `k` at minute `n`, modulo `1000000007`.** Two walks are different if some path in them is different (two listed paths are different even if they look the same).

Write the function `bellWalks(k, paths, n, m)` (in Python and C: `bell_walks`) that returns the count.

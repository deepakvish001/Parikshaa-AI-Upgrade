For every remainder mod `p`, count how many of the numbers `C(n, k)` leave it.

`p` is a prime, and `C(n, k)` is the number of ways to choose `k` things out of `n`. A wheel has `p` spokes `0` to `p − 1`. For each `k` from `0` to `n` it stops at spoke `C(n, k) mod p`.

**For every spoke, count how many of the `n + 1` turns stop there.**

Write the function `stopCounts(n, p)` (in Python and C: `stop_counts`) that returns `p` counts, for spokes `0, 1, …, p − 1`.

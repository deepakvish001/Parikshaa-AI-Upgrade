A temple wheel has `p` spokes, numbered `0` to `p − 1`, where `p` is a prime. A bell ringer has `n` small bells. For each `k` from `0` to `n` he turns the wheel once, and it stops at spoke `C(n, k) mod p`. Here `C(n, k)` is the number of ways to choose `k` bells out of `n`.

**For every spoke, count how many of the `n + 1` turns stop there.**

Write the function `stopCounts(n, p)` (in Python and C: `stop_counts`) that returns `p` counts, for spokes `0, 1, …, p − 1`.

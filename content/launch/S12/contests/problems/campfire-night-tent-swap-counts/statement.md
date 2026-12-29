**For every `m` from `0` to `n`, count the ways of placing `n` scouts in `n` tents so that exactly `m` scouts are wrongly placed.** Print each count modulo `998244353`.

- Tents stand in a circle, numbered `0` to `n - 1` clockwise. Scouts are also numbered `0` to `n - 1`.
- Every tent gets exactly one scout.
- Scout `i` is **wrongly placed** if they are in tent `i` (their own tent), or in the tent `d` places clockwise from it, that is tent `(i + d) mod n`.

Write the function `tentCounts(n, d)` (in Python and C: `tent_counts`) that returns the `n + 1` counts.

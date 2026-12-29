Find weights matching every window total, with the heaviest crate as light as possible.

- `n` crates stand in a ring, numbered `0` to `n - 1`; crate `0` follows `n - 1`.
- `b[i]` is the total of crates `i, i+1, ..., i+k-1` going round.
- Every weight is a whole number, `0` or more.

**Print the heaviest weight and then the weights.** If nothing fits the totals, return only `-1`. Any correct list is accepted.

Write the function `rebuildRing(n, k, b)` (in Python and C: `rebuild_ring`) that returns the heaviest weight followed by the `n` weights.

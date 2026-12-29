Find the smallest strength with which a porter can get from gate `1` to gate `n`.

- `n` gates and `m` two-way lanes. Lane `j` has a climb of height `h`.
- A porter of **strength** `x` can walk a lane **alone** if its height is at most `x`.
- On any lane they may instead call a helper, and then the height does not matter.
- The helper helps **at most `k` times** in the journey, and **never on two walks in a row** (even on the same lane).
- Gates and lanes may be visited more than once. Every helped walk counts as one time.

**Find the smallest strength `x` (at least `0`) with which gate `n` can be reached.** If no strength works, the answer is `-1`.

Write the function `leastStrength(n, k, lanes)` (in Python and C: `least_strength`) that returns it.

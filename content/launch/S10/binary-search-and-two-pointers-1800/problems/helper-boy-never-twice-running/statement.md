The mandi has `n` gates joined by `m` lanes. Lanes work both ways. A porter starts at gate `1` with a sack and must reach gate `n`. Lane `j` has a climb of height `h`.

A porter of **strength** `x` can walk a lane **alone** if its height is at most `x`. On any lane he may instead call the helper boy, and then the height does not matter. The boy helps **at most `k` times** in the whole journey, and **never on two walks in a row** (even on the same lane), because he must rest.

The porter may visit gates and lanes more than once. Every walk of a lane with help counts as one time.

**Find the smallest strength `x` (at least `0`) with which he can reach gate `n`.** If he cannot reach it with any strength, the answer is `-1`.

Write the function `leastStrength(n, k, lanes)` (in Python and C: `least_strength`) that returns it.

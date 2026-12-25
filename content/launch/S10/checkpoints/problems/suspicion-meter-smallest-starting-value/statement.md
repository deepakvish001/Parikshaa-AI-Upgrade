A screening line has a suspicion meter. Its dial shows values from `0` to `H` only. There are `n` bags in a fixed order, and bag `i` has a score `d[i]`. When bag `i` is screened the meter goes from `v` to `v + d[i]`, but **it stops at the ends of the dial**: a result below `0` becomes `0`, and a result above `H` becomes `H`.

Handle `q` operations in order:

- `1 i v`: the score of bag `i` is corrected to `v`.
- `2 l r g`: a supervisor will screen bags `l, l+1, ..., r` in this order and wants the meter to show **at least `g`** at the end. **What is the smallest value from `0` to `H` the meter can start at?** If no start works, the answer is `-1`.

A question does not change any score.

Write the function `smallestStarts(n, H, d, ops)` (in Python and C: `smallest_starts`) that returns the answers to the type 2 operations.

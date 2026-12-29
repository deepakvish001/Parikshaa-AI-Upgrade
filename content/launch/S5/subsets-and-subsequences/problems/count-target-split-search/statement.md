A ledger has `n` entries `a[i]`: sales are positive, refunds negative, cancelled bills `0`. A **group** is any subset of the entries, each used at most once. Groups differ if they choose different entries, even with equal numbers. The empty group has sum `0`, so it counts when `k = 0`.

**Print how many groups have a sum of exactly `k`.**

Write `countTarget(a, k)` (in Python and C: `count_target`). With `n` up to 40 there are `2^40 ≈ 1.1 · 10^12` groups, too many to try. Split into two halves:

- a recursive `collectSums(a, i, end, sum, out)` (in Python and C: `collect_sums`) picks or skips each of `a[i..end-1]` and stores every subset sum, the empty one too;
- every group is a left part plus a right part, so for each left sum `s` count right sums equal to `k - s`.

The answer can reach `2^40` and sums `4 · 10^10`: use 64-bit integers (`long long` in C++ and C, `long` in Java).

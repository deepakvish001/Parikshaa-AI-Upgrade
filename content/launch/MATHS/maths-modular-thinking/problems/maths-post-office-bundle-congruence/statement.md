At a post office, letters come tied in bundles of exactly `a`. The clerk takes `x` bundles and packs all their letters into postbags of exactly `m` letters each, as many full bags as possible. Then exactly `b` letters must be left over.

In symbols, `a · x` leaves the remainder `b` when divided by `m`. This is written `a · x ≡ b (mod m)`.

The clerk may take any whole number of bundles from `lo` to `hi`, both ends included.

**For each of `t` cases, find how many values of `x` work, and the smallest one.** If none works, the smallest one is `-1`.

Write the function `solveBundles(a, b, m, lo, hi)` (in Python and C: `solve_bundles`) that returns the count and the smallest `x`.

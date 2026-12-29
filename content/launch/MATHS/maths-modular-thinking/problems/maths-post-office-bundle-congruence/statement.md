Letters come in bundles of exactly `a`. You take `x` bundles and pack all their letters into postbags of exactly `m`, as many full bags as possible; exactly `b` letters must be left over. That is, `a · x` leaves remainder `b` when divided by `m`, written `a · x ≡ b (mod m)`. `x` is any whole number from `lo` to `hi`, both ends included.

**For each of `t` cases, find how many values of `x` work, and the smallest one.** If none works, the smallest one is `-1`.

Write the function `solveBundles(a, b, m, lo, hi)` (in Python and C: `solve_bundles`) that returns the count and the smallest `x`.

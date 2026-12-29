**For every module `v`, find the smallest distance between two clashing modules of its assembly.**

- `n` modules form a rooted tree. Module `1` is the root; every other module `i` is joined by one cable to its parent `p[i]`.
- Each module's sensor vibrates at frequency `f[i]`.
- Two **different** modules **clash** if `|f[x] - f[y]| ≤ K`.
- The **assembly** of `v` is `v` together with every module below it.
- The distance between two modules is the number of cables on the path between them.

If the assembly has no clashing pair, the value for `v` is `-1`.

Write the function `closestClash(n, k, f, parent)` (in Python and C: `closest_clash`) that returns the `n` values.

The electronics of a space telescope form a rooted tree of `n` modules. Module `1` is the root, and every other module `i` is joined by one cable to its parent `p[i]`. Each module carries one sensor that vibrates at the frequency `f[i]`.

Two **different** modules **clash** if their frequencies differ by at most `K`, that is `|f[x] - f[y]| ≤ K`.

The **assembly** of module `v` is `v` together with every module below it. The distance between two modules is the number of cables on the path between them.

**For every module `v`, find the smallest distance between two clashing modules of its assembly.** If the assembly has no clashing pair, the value for `v` is `-1`.

Write the function `closestClash(n, k, f, parent)` (in Python and C: `closest_clash`) that returns the `n` values.

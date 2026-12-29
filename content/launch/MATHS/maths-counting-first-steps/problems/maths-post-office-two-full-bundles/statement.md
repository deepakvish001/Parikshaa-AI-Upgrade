A sack holds letters for `k` villages, `c[i]` of them for village `i`. You take letters out one at a time **without looking** at the address. You want to be **sure** of at least `m` letters for one village **and** at least `m` for a second, different village.

**For each of `q` values of `m`, find the smallest number of letters you must take out so that this is certain, whatever letters come out.** If it cannot happen even with the whole sack, the answer is `-1`.

Write the function `twoBundles(c, queries)` (in Python and C: `two_bundles`) that returns one answer for each value of `m`.

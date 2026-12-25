A post office has one big sack of letters for `k` villages. The sack holds `c[i]` letters for village `i`. The postman takes letters out one at a time **without looking** at the address.

He wants to be **sure** of having at least `m` letters for one village **and** at least `m` letters for a second, different village.

**For each of `q` values of `m`, find the smallest number of letters he must take out so that this is certain, whatever letters come out.** If it can never happen, even with the whole sack, the answer is `-1`.

Write the function `twoBundles(c, queries)` (in Python and C: `two_bundles`) that returns one answer for each value of `m`.

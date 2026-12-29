There are `k` shops; shop `j` sells trays at `m[j]` prices, in non-decreasing order (repeats allowed). A **price band** `[lo, hi]` is **good** if every shop has at least one price `p` with `lo ≤ p ≤ hi`. Its width is `hi − lo`; width 0 is allowed: if one price is sold by every shop, `[p, p]` is good.

**For each festival, print the narrowest good band `lo hi`, and how many different good bands have that smallest width.** If there are several, print the one with the smallest `lo`. Two such bands are different if their `lo` differ.

There are `t` festivals. Write the function `narrowestBand(shops)` (in Python and C: `narrowest_band`) that returns `lo`, `hi` and the count for one festival. There can be up to `10^5` prices and `10^5` shops, so checking every shop for every possible `lo` is too slow.

Every Diwali, the residents' committee of a housing society in Lucknow sets up a tasting stall. It buys **one tray of mithai from each of `k` halwai shops**, and the members vote for the best one. To keep the vote fair, the committee wants the trays to cost about the same: all the chosen prices should lie inside one **price band** `[lo, hi]` that is as narrow as possible.

Shop `j` sells trays at `m[j]` prices, given in non-decreasing order (the same price can appear more than once). A band `[lo, hi]` is **good** if every shop has at least one price `p` with `lo ≤ p ≤ hi`. Its width is `hi − lo`.

**For each festival, print the narrowest good band `lo hi`, and how many different good bands have that same smallest width.** If several narrowest bands exist, print the one with the smallest `lo`. Two bands of the smallest width are different if their `lo` differ. (A narrowest band always starts and ends at real prices, so there are finitely many of them.)

A band of width 0 is allowed: if one price is sold by every shop, `[p, p]` is good.

There are `t` festivals (test cases). Write the function `narrowestBand(shops)` (in Python and C: `narrowest_band`) that returns `lo`, `hi` and the count for one festival. There can be up to `10^5` prices and up to `10^5` shops, so checking every shop for every possible `lo` is too slow.

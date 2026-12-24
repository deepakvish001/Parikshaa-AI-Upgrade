A treasure hunt map is a grid of `n` rows and `m` columns: `.` is land and `#` is rock. There are `k` camps on different land squares, numbered `1` to `k` in the order given.

The party of camp `i` sets out at minute `t`. At that minute it claims its camp square. Every minute after that, it spreads from all squares it holds to the land squares that share a side with them.

A square belongs to the party that gets there **first**, and never changes hands. If two parties get there in the same minute, the **smaller camp number** wins. A camp square can be taken by another party before its own party sets out. Then that party gets nothing from it and does not start.

**For every camp, find how many squares its party claims in the end.**

Write the function `claimedSquares(map, camps)` (in Python and C: `claimed_squares`) that returns the `k` counts.

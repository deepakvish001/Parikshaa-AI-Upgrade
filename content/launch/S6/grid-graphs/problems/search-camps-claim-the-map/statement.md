**For every camp, find how many squares its party claims in the end.**

- The map is a grid of `n` rows and `m` columns: `.` is land and `#` is rock. There are `k` camps on different land squares, numbered `1` to `k` in the order given.
- The party of camp `i` sets out at minute `t` and claims its camp square at that minute. Every minute after that, it spreads from all squares it holds to the land squares that share a side with them.
- A square belongs to the party that gets there **first**, and never changes hands. In the same minute, the **smaller camp number** wins.
- If another party takes a camp square before its own party sets out, that party gets nothing from it and does not start.

Write `claimedSquares(map, camps)` (in Python and C: `claimed_squares`) that returns the `k` counts.

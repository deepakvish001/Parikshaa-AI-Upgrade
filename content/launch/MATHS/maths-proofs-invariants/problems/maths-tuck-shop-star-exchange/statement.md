Cards have levels `1` to `m`, and you hold `have[i]` cards of level `i`. For every level `i` below `m` there is a rate `rate[i]`: one **trade** gives `rate[i]` cards of level `i` for exactly **one** card of level `i + 1`. Level `m` cards cannot be traded. You trade as long as any trade is possible; the end result is the same in every order.

**Find how many trades are made, and how many cards you hold at the end.**

Write the function `tradeStars(m, have, rate)` (in Python and C: `trade_stars`) that returns the two numbers. In the arrays, index `0` is level `1`, and `rate` has `m - 1` numbers.

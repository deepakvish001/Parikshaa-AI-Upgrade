The hostel tuck shop gives star cards. Cards have levels `1` to `m`. Right now you hold `have[i]` cards of level `i`.

For every level `i` below `m` the shop has a rate `rate[i]`. In one **trade** you give `rate[i]` cards of level `i` and get exactly **one** card of level `i + 1`. Level `m` is the highest, so its cards cannot be traded.

You keep trading as long as any trade is possible, in any order you like. It can be shown that the end result is the same for every order.

**Find how many trades are made, and how many cards you hold at the end.**

Write the function `tradeStars(m, have, rate)` (in Python and C: `trade_stars`) that returns the two numbers. In the arrays, index `0` is level `1`, and `rate` has `m - 1` numbers.

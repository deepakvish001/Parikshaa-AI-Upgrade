Cut a string of length `L` into pieces and sell all of them for the most money after paying for the cuts.

A marigold string is `L` feet long. A piece can be `1` to `m` feet long, and a piece of `k` feet sells for `price[k]` rupees. Lengths are whole feet, and several pieces may have the same length.

Every cut costs `c` rupees, so `t` pieces need `t - 1` cuts. **The whole string must be sold.**

**Return the largest money left after paying for the cuts.** It may be negative.

Write the function `bestProfit(L, m, c, price)` (in Python and C: `best_profit`) that returns it.

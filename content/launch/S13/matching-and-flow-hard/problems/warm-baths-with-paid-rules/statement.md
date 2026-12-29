**Change the temperatures of `n` water baths to get the smallest total cost, and return that cost.** Bath `i` is now at `a_i`. Warming it costs `u_i` coins per degree, cooling it costs `d_i` coins per degree. New temperatures are whole numbers, as low or high as you like, also below zero.

There are `m` rules. Rule `(i, j, c, p)` asks for `x_i - x_j ≤ c` in the new temperatures `x`. `c` may be negative: then bath `i` should be cooler than bath `j` by at least `-c` degrees. A rule may be broken, but you pay `p` coins for each degree above `c`.

Total cost = changes of the baths plus payments for broken rules.

Write `cheapestSetting(a, u, d, rules)` (in Python and C: `cheapest_setting`) that returns this cost.

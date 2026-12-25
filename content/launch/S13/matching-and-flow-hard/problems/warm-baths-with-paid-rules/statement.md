A laboratory has `n` water baths. Bath `i` now has the temperature `a_i`. Before today's crystals are put in, the chemist may change the temperatures. To make bath `i` warmer costs `u_i` coins for each degree, and to make it cooler costs `d_i` coins for each degree. The new temperatures must be whole numbers. They may be as low or as high as you like, also below zero.

There are `m` rules. Rule `(i, j, c, p)` says that bath `i` should be at most `c` degrees warmer than bath `j`. In other words, `x_i - x_j ≤ c` should hold for the new temperatures `x`. The number `c` may be negative: then bath `i` should be cooler than bath `j` by at least `-c` degrees. A rule may be broken, but then the chemist pays `p` coins for each degree above `c`.

**Find the smallest total cost**: the changes of the baths plus the payments for broken rules.

Write the function `cheapestSetting(a, u, d, rules)` (in Python and C: `cheapest_setting`) that returns this cost.

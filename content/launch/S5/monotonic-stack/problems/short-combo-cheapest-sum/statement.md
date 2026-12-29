You are given dish prices `a[1], ..., a[n]` in counter order. A **combo** is a block of consecutive dishes `l..r` (`l ≤ r`) with **at most `W` dishes**, so `r − l + 1 ≤ W`. Its **deal price** is the price of its cheapest dish. A single dish is a combo too.

**Print the sum of the deal prices of all combos.** If several dishes of a combo share the cheapest price, it is added once for that combo.

Write the function `shortComboTotal(a, W)` (in Python and C: `short_combo_total`). Walking through every combo takes about `n · W` steps, too slow when `W` is close to `n = 10^5`: use a stack. The sum can reach about `5 · 10^15`, so use 64-bit integers.

The canteen at a Bengaluru tech park lays out `n` dishes in a row on its lunch counter. Their prices, in counter order, are `a[1], ..., a[n]`.

This week the canteen runs a **combo offer**. A combo is any block of consecutive dishes `l..r` (with `l ≤ r`) that has **at most `W` dishes**, so `r − l + 1 ≤ W`. The **deal price** of a combo is the price of its cheapest dish: you pay for that one dish and get the rest of the block free. A single dish is a combo too, with its own price as the deal price.

The manager, Mrs Iyer, wants to know how much the offer could cost on paper. **Print the sum of the deal prices of all combos of at most `W` consecutive dishes.**

If several dishes of a combo share the cheapest price, the deal price is still that one price, added once for the combo. Write the function `shortComboTotal(a, W)` (in Python and C: `short_combo_total`). Walking through every combo takes about `n · W` steps, too slow when `W` is close to `n = 10^5`; use a stack. The sum can reach about `5 · 10^15`, so use 64-bit integers.

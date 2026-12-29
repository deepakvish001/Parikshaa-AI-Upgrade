**Find the lexicographically smallest packing order in which every one of `n` orders is finished in time, or print -1.** Orders are numbered `1` to `n`. Order `i` takes `p_i` minutes, where `p_i` is `1`, `2` or `3`, and must be **finished** at minute `d_i` or earlier.

Packing starts at minute 0. It takes one order at a time, without a break inside an order.

Among all lists where everyone is served in time, take the one with the smallest first number; among those, the smallest second number; and so on.

Write `servingList(n, p, d)` (in Python and C: `serving_list`) that returns the list, or an empty list if it does not exist.

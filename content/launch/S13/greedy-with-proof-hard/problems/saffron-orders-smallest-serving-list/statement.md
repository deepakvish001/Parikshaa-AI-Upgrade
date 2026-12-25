A saffron shop in Pampore has one packing table and `n` orders, numbered `1` to `n` in the order in which they came in. Packing order `i` takes `p_i` minutes, and `p_i` is `1`, `2` or `3`. The order must be **finished** at minute `d_i` or earlier.

Packing starts at minute 0. The table packs one order at a time, without a break inside an order.

The owner writes the list of the orders as they will be packed. Everyone must be served in time. Among all such lists, he wants the one whose first number is the smallest; among those, the one whose second number is the smallest; and so on.

**Find this list, or print -1 if not all orders can be finished in time.**

Write the function `servingList(n, p, d)` (in Python and C: `serving_list`) that returns the list, or an empty list if it does not exist.

Earn the most from orders with deadlines on one kiln, when one order may be handed to a neighbour.

There are `n` orders. Order `i` needs `t[i]` hours in the kiln, must be finished by hour `d[i]`, and pays `p[i]` rupees. Your kiln fires one order at a time, without breaks inside an order, starting at hour `0`.

A neighbour fires **at most one** order for you. It starts at hour `0`, takes none of your kiln time, and you still get the full pay. It must also be done by its deadline.

An order that would be late is refused.

**Return the most money you can earn.**

Write the function `bestPay(t, d, p)` (in Python and C: `best_pay`).

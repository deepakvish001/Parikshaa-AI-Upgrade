A potter has `n` orders. Order `i` needs `t[i]` hours in the kiln, must be finished by hour `d[i]`, and pays `p[i]` rupees. Her kiln fires one order at a time, without breaks inside an order, starting at hour `0`.

Her neighbour has a kiln too and agrees to fire **at most one** order for her. He starts it at hour `0`, it takes none of her kiln time, and she still gets the full pay. It must also be done by its deadline.

An order that would be late is simply refused. **Find the most money she can earn.**

Write the function `bestPay(t, d, p)` (in Python and C: `best_pay`).

A factory has one hydraulic press. It has `n` orders, and the press can work on only one order at a time. It starts at minute `0`.

Order `i` needs `t_i` minutes and must be finished by minute `d_i`. The press can be run faster for an order: you may cut its time by **up to** `r_i` minutes, and every minute cut costs `c_i` rupees. You may choose the order of the work.

**Find the least total money needed so that every order finishes by its deadline, or `-1` if it cannot be done.**

Write the function `cheapestRush(n, t, d, r, c)` (in Python and C: `cheapest_rush`).

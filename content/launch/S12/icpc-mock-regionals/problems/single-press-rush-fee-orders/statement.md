**Find the least total money needed so that every order finishes by its deadline, or `-1` if it cannot be done.**

- One press has `n` orders, works on only one at a time, and starts at minute `0`.
- Order `i` needs `t_i` minutes and must be finished by minute `d_i`.
- You may cut its time by **up to** `r_i` minutes, and every minute cut costs `c_i` rupees.
- You may choose the order of the work.

Write the function `cheapestRush(n, t, d, r, c)` (in Python and C: `cheapest_rush`).

**Find the largest total income from selling fresh comb pieces over `n` days.**

- On the morning of day `i`, `a_i` pieces are cut.
- A piece cut on day `i` can be sold on the days `i, i + 1, ..., i + D`. After that it is thrown away. `D` is the same for all pieces.
- On day `j`, the shop buys **at most** `u_j` pieces, for `p_j` rupees each.

All numbers are known in advance. You may sell fewer pieces than the shop wants, and you may throw pieces away.

Write `bestIncome(n, D, a, u, p)` (in Python and C: `best_income`) that returns this number.

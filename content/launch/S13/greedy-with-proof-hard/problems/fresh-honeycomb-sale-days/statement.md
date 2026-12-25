A honey farm near Muzaffarpur sells pieces of fresh comb. The season has `n` days.

- On the morning of day `i`, the farm cuts `a_i` pieces.
- A piece cut on day `i` can be sold on the days `i, i + 1, ..., i + D`. After that it is not fresh and is thrown away. The number `D` is the same for all pieces.
- On day `j`, the shop buys **at most** `u_j` pieces, and pays `p_j` rupees for each.

The farm knows all numbers before the season starts. It may sell fewer pieces than the shop wants, and it may throw pieces away.

**Find the largest total income of the season.**

Write the function `bestIncome(n, D, a, u, p)` (in Python and C: `best_income`) that returns this number.

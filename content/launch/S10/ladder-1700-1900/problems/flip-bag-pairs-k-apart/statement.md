Find the smallest total cost that leaves every bag on a round belt the right way up.

The belt has `n` places, numbered `0` to `n - 1`, with one bag on each. A bag lies either the right way up (`U`) or upside down (`D`).

Button `i` **turns over two bags**: the one at place `i` and the one at place `(i + k) mod n`. One press costs `c_i` rupees.

**Return the smallest total cost**, or `-1` if it cannot be done.

Write the function `minCost(n, k, belt, c)` (in Python and C: `min_cost`).

A round luggage belt has `n` places, numbered `0` to `n - 1`, with one bag on each. A bag lies either the right way up (`U`) or upside down (`D`).

Beside place `i` there is a button. Pressing it **turns over two bags**: the bag at place `i` and the bag at place `(i + k) mod n`. One press costs `c_i` rupees.

**Find the smallest total cost that leaves every bag the right way up**, or `-1` if it cannot be done.

Write the function `minCost(n, k, belt, c)` (in Python and C: `min_cost`) that returns it.

A lottery counter has `n` tickets in a row. Ticket `i` shows the number `x[i]` and has the price `v[i]`.

The shopkeeper makes **bundles**. A bundle is a group of neighbouring tickets. It is **lucky** if the XOR of all its numbers is **at least** `k`. No ticket can be in two bundles. Tickets may be left out of every bundle.

Only lucky bundles are sold, each for the sum of its ticket prices.

**Find the largest total money the shopkeeper can get.**

Write the function `bestSale(n, k, x, v)` (in Python and C: `best_sale`) that returns this amount.

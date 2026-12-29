Pick non-overlapping lucky groups of tickets with the largest total price.

- There are `n` tickets in a row. Ticket `i` shows `x[i]` and costs `v[i]`.
- A **bundle** is a group of neighbouring tickets. It is **lucky** if the XOR of its numbers is **at least** `k`.
- No ticket can be in two bundles. Tickets may be left out of every bundle.
- Only lucky bundles are sold, each for the sum of its prices.

**Find the largest total money possible.**

Write the function `bestSale(n, k, x, v)` (in Python and C: `best_sale`) that returns this amount.

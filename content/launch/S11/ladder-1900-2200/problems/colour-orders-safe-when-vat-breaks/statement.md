There are `k` pigments, numbered `1` to `k`, and `n` vats that each hold a fixed blend of them. **Count the colour orders that can still be made no matter which single vat breaks.**

- A vat is written as a number: bit `j-1` of it is 1 if the vat contains pigment `j`.
- A **colour order** is a non-empty set of pigments.
- To make it, some whole vats are poured together. Only vats with no pigment outside the order may be used, and together they must contain every pigment of the order.
- An order is **safe** if it can still be made after any single vat breaks.
- Two vats with the same blend are two different vats.

Write the function `safeOrders(k, vats)` (in Python and C: `safe_orders`) that returns the number of safe orders.

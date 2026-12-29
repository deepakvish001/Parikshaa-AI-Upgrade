Cut a list of orders into batches so that the profit is as large as possible.

- `n` orders are in arrival order. Order `i` is cooked by kitchen `c[i]`.
- A **batch** is a group of neighbouring orders. Every order is in exactly one batch, and a batch has at most `L` orders.
- A kitchen gives a **combo** in a batch if **exactly `k`** orders of that batch are its orders. Fewer or more gives nothing.
- Each combo earns `R` rupees, and each batch costs `F` rupees. The same kitchen can give combos in several batches.

**Return the largest total profit (combo money minus batch costs).** It can be negative.

Write the function `bestProfit(n, k, L, R, F, c)` (in Python and C: `best_profit`).

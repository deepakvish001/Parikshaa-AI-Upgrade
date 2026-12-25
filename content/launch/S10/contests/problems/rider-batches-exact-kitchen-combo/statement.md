A food delivery app has `n` orders in the order they arrived. Order `i` is cooked by kitchen `c[i]`.

The app cuts the whole list into **batches**. A batch is a group of orders that are next to each other. Every order belongs to exactly one batch, and a batch has at most `L` orders.

A kitchen gives a **combo** in a batch if **exactly `k`** of the orders in that batch are its orders. Fewer than `k`, or more than `k`, gives nothing. Each combo earns `R` rupees, and each batch costs `F` rupees for its rider. The same kitchen can give a combo in several batches.

**Choose the batches so that the total profit (combo money minus rider costs) is as large as possible.** The profit can be negative.

Write the function `bestProfit(n, k, L, R, F, c)` (in Python and C: `best_profit`) that returns this profit.

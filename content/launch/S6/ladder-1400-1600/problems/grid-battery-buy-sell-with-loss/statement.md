A town's electricity board has a very large battery, empty at the start. It knows the price of one unit of power for each of the next `n` hours: `p[1], ..., p[n]`.

In each hour it does **at most one** of these:

- **buy** one unit and store it, paying `p[i]`;
- **sell** one stored unit, earning `p[i] - f`, where `f` is a fixed line loss charge.

The battery can hold any number of units. Units still stored after hour `n` earn nothing.

**Find the largest total profit, which is the money earned minus the money paid.**

Write the function `bestProfit(f, price)` (in Python and C: `best_profit`) that returns it.

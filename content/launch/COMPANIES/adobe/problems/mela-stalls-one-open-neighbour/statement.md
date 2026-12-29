Choose which nodes of a tree to open for the largest profit, when each open one may have at most one open neighbour. There are `n` stall spots joined by `n - 1` lanes, so there is exactly one way between any two. Opening stall `i` earns `worth[i]` rupees.

**Every open stall may have at most one open neighbour** (a neighbour is a stall joined by one lane). If both ends of a lane are open, a guard must be hired for that lane, at its `cost`.

**Find the largest total profit: the worth of all open stalls minus the guard costs.** You may open any set of stalls that keeps the rule, including none.

Write the function `bestProfit(n, worth, lanes)` (in Python and C: `best_profit`), where each lane is `(u, v, cost)`.

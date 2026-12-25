A mela ground has `n` stall spots joined by `n - 1` lanes, so that there is exactly one way to walk between any two spots. The committee chooses which stalls to **open**. Opening stall `i` earns `worth[i]` rupees.

A crowd rule applies: **every open stall may have at most one open neighbour** (a neighbour is a stall joined to it by one lane). If both ends of a lane are open, the committee must hire a guard for that lane and pay its `cost`.

**Find the largest total profit: the worth of all open stalls minus the guard costs.** You may open any set of stalls that keeps the rule, including none.

Write the function `bestProfit(n, worth, lanes)` (in Python and C: `best_profit`), where each lane is `(u, v, cost)`.

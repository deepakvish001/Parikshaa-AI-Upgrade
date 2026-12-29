**Find the largest total profit, which is the money earned minus the money paid.**

- A battery is empty at the start. The price of one unit of power for each of the next `n` hours is `p[1], ..., p[n]`.
- In each hour you do **at most one** of these:
  - **buy** one unit and store it, paying `p[i]`;
  - **sell** one stored unit, earning `p[i] - f`, where `f` is a fixed line loss charge.
- The battery can hold any number of units. Units still stored after hour `n` earn nothing.

Write `bestProfit(f, price)` (in Python and C: `best_profit`) that returns it.

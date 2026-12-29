**Find the smallest total cost of lanterns so that every stall is lit.** The ground has `n` rows and `m` columns. Some cells hold **sacks**; every other cell is a **stall**.

A lantern hangs only at a stall. It lights its own stall and shines four ways along its row and column until the light meets sacks or the edge. Light never passes sacks. Lanterns do not block light, and a stall may be lit by many.

Each stall has its own lantern price.

Write `lanternCost(n, m, cost)` (in Python and C: `lantern_cost`) that returns this total. `cost[i][j]` is `0` for a cell with sacks, else the price of a lantern at that stall.

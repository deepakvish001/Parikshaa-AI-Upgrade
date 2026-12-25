The spice traders of Kozhikode open a night market. The ground is a grid of `n` rows and `m` columns. Some cells hold a stack of **sacks**, and every other cell is a **stall**.

A lantern can hang only at a stall. It lights its own stall and shines in four directions along its row and its column, over the other stalls, until the light meets sacks or the end of the ground. Light never passes sacks. Lanterns do not block light, and a stall may be lit by many lanterns.

Hanging a lantern at a stall costs what that stall's owner asks.

**Find the smallest total cost so that every stall is lit.**

Write the function `lanternCost(n, m, cost)` (in Python and C: `lantern_cost`) that returns this total. `cost[i][j]` is `0` for a cell with sacks, and otherwise the price of a lantern at that stall.

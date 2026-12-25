A power exchange has `n` zones and `m` possible one-way trades. Trade `u v w` moves a block of power from zone `u` to zone `v` and costs `w`; a negative cost means the trader earns money.

A **ring** is a chain of trades that starts in some zone and ends in the same zone. It **pays** if its total cost is below zero. Traders want to finish quickly. **Find the smallest number of trades in a ring that pays.** If no ring pays, print `-1`.

Write the function `shortestRing(n, trades)` (in Python and C: `shortest_ring`).

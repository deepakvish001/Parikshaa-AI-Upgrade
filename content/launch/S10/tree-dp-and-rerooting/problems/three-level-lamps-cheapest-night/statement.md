There are `n` hill villages joined by `n - 1` roads, and you can go from any village to any other. Every village has one street lamp with three levels: `0` (off), `1` (dim) and `2` (bright). The lamp of village `i` is at level `level[i]` now.

Every village also has a knob. **One turn of the knob in village `i` raises the lamp of village `i` and the lamps of all villages joined to `i` by a road by one level.** A lamp at level `2` goes back to `0`. One turn costs `cost[i]`. You may turn any knob any number of times, in any order.

**Find the smallest total cost that leaves every lamp off. If it cannot be done, return `-1`.**

Write the function `cheapestNight(n, level, cost, u, v)` (in Python and C: `cheapest_night`).

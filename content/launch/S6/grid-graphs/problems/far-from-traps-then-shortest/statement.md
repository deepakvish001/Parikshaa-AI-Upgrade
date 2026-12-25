A treasure map is a grid of `n` rows and `m` columns. `S` is where you start, `E` is the treasure, `X` is a trap, `#` is a rock and `.` is open ground.

The **danger distance** of a square is the smallest value of `|r1 - r2| + |c1 - c2|` over all traps, where the square is in row `r1`, column `c1` and the trap in row `r2`, column `c2`. Rocks do not change it. The **safety** of a route is the smallest danger distance over all its squares, including `S` and `E`.

A route goes from `S` to `E` by steps up, down, left or right. It never enters a rock or a trap.

**First make the safety as large as possible. Among the routes with that safety, find the fewest steps.** Print both numbers, or `-1 -1` if there is no route.

Write the function `safestRoute(map)` (in Python and C: `safest_route`) that returns the two numbers.

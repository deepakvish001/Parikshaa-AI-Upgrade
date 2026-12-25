A woodworker has carved `n` circular grooves into a big table top. Groove `i` is the circle with centre `(x_i, y_i)` and radius `r_i`. No two grooves are the same circle.

An ant stands at the rightmost point `(x_1 + r_1, y_1)` of groove 1. It wants to reach the rightmost point `(x_n + r_n, y_n)` of groove `n`. It walks only along grooves. Where two grooves cross or touch, it may move from one to the other.

**Find the length of the shortest walk, or print `-1` if the ant cannot get there.**

Write the function `shortestWalk(grooves)` (in Python and C: `shortest_walk`) that returns this length or `-1`.

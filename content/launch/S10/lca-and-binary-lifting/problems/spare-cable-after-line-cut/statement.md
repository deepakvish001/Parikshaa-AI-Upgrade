For each plan, find the pole reached after walking `k` lines from `u` towards `v` in the changed grid.

`n` poles form a tree. Pole `1` is at the substation, and every other pole `i` has one line to pole `parent[i]`.

In a plan, the line between pole `x` and `parent[x]` is removed, and a spare cable is added between poles `a` and `b`. The walk from `u` towards `v` takes the route with no repeated pole.

**Print the pole after exactly `k` lines.** Print `-1` if the changed grid has no route from `u` to `v`, or if that route has fewer than `k` lines.

Each plan is separate: the grid is restored before the next one. The spare cable counts as one line.

Write the function `poleAfter(n, parent, plans)` (in Python and C: `pole_after`) that returns one number for every plan.

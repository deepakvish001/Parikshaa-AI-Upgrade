A village grid has `n` poles. Pole `1` is at the substation, and every other pole `i` has one line to pole `parent[i]`. So there is exactly one route between any two poles.

The crew plans repairs on paper. In one plan, the line between pole `x` and `parent[x]` is removed, and a spare cable is added between poles `a` and `b`. An inspector then walks from pole `u` towards pole `v` along lines of the changed grid, taking the route with no repeated pole.

**For each plan, print the pole where the inspector stands after walking exactly `k` lines.** Print `-1` if the changed grid has no route from `u` to `v`, or if that route has fewer than `k` lines.

Each plan is separate: the grid is as it was before the next one. The spare cable counts as one line.

Write the function `poleAfter(n, parent, plans)` (in Python and C: `pole_after`) that returns one number for every plan.

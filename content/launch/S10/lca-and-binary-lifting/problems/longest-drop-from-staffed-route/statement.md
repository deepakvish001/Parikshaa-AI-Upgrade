For each route from pole `a` to pole `b`, find the longest distance from any pole to that route.

`n` poles are joined so that there is exactly one route between any two. Pole `1` is the substation. Every other pole `i` has a line of `length[i]` metres to pole `parent[i]`.

A lineman stands on **every pole of the route** from `a` to `b`, both ends included.

**For each plan `(a, b)`, take every pole's distance to the closest pole of the route, and return the largest of these.** The plans are independent.

Write the function `longestReach(n, parent, length, a, b)` (in Python and C: `longest_reach`) that returns one number for each plan.

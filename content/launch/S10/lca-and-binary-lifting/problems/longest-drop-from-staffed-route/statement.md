An electricity board has `n` poles joined by power lines so that there is exactly one route between any two poles. Pole `1` is the substation. Every other pole `i` has a line of `length[i]` metres to pole `parent[i]`.

On a storm day the board posts a lineman on **every pole of the route** from pole `a` to pole `b`, both ends included. When some pole loses power, the nearest posted lineman walks to it along the lines.

**For each plan `(a, b)`, find the longest walk any pole of the network could need.** In other words, for every pole take its distance to the closest pole of the route, and report the largest of these distances. The plans are independent.

Write the function `longestReach(n, parent, length, a, b)` (in Python and C: `longest_reach`) that returns one number for each plan.

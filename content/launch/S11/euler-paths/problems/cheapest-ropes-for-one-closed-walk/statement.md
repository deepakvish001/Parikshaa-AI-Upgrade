`n` posts stand in a line, post `i` at position `x_i` (strictly increasing). `m` ropes are tied, each between two different posts; two posts may have several.

You want **one closed round**: start at a post, move along ropes, **use every rope exactly once**, and end where you began. Posts with no rope need not be visited.

**New ropes** may be tied between any two posts; one between posts `i` and `j` costs `x_j − x_i` (its length). New ropes must also be used exactly once.

**Find the smallest total cost of new ropes** that makes such a round possible.

Write the function `cheapestRopes(x, ropes)` (in Python and C: `cheapest_ropes`) that returns this cost.

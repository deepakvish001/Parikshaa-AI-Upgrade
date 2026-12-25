A stage crew has `n` posts in a straight line above the stage. Post `i` is at position `x_i`, and the positions strictly increase. `m` ropes are already tied, each between two different posts. Two posts may have several ropes.

A light technician wants to make **one closed round**: start at a post, move along ropes from post to post, **use every rope exactly once**, and end where the round began. Posts with no rope need not be visited.

The crew may tie **new ropes** between any two posts. A rope between posts `i` and `j` costs `x_j − x_i` (its length). New ropes must be used in the round too, exactly once each.

**Find the smallest total cost of new ropes** that makes such a round possible.

Write the function `cheapestRopes(x, ropes)` (in Python and C: `cheapest_ropes`) that returns this cost.

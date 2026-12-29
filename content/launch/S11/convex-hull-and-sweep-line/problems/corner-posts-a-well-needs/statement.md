An estate is a **strictly convex** polygon with `n` corner posts, listed counter-clockwise. There are `q` wells. A point on the fence counts as inside.

**One** corner post may be removed. The fence then goes straight from the post before it to the post after it. A corner is **needed** by a well if the well is inside the estate now but falls outside after that corner is removed.

**For each well, find the number of corners it needs.** Every removal is considered on its own, starting from the full estate. If the well is outside the estate already, the answer is `-1`.

Write the function `criticalCorners(xs, ys, wx, wy)` (in Python and C: `critical_corners`) that returns one number for each well.

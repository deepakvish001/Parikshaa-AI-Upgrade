An estate is a **strictly convex** polygon with `n` corner posts, listed counter-clockwise. There are `q` possible places for one extra post.

For each place, a rope is stretched tightly round the old corner posts and the new post, and the estate becomes the land inside the rope. Each place is considered alone.

**For each place, find twice the area of the new estate** (always a whole number). If the new post is inside the old estate or on its fence, the area does not change.

Write the function `grownAreas(xs, ys, px, py)` (in Python and C: `grown_areas`) that returns one number for each place.

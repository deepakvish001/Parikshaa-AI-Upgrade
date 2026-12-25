An estate is a **strictly convex** polygon with `n` corner posts, listed counter-clockwise. The owner is thinking about one extra post. There are `q` possible places for it.

For each place, a rope is stretched tightly around the old corner posts and the new post, and the estate becomes the land inside the rope. Each place is considered alone: the other new places are not there.

**For each place, find twice the area of the new estate.** Twice the area of a polygon with whole-number corners is always a whole number. If the new post is inside the old estate or on its fence, the area does not change.

Write the function `grownAreas(xs, ys, px, py)` (in Python and C: `grown_areas`) that returns one number for each place.

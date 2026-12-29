**Find where you end up after `k` rounds of hops, starting at `(x, y)`.**

- There are `n` poles; pole `i` is at `(a_i, b_i)`.
- A **hop over a pole** takes you to its other side: the pole ends up exactly in the middle of the straight line from your old spot to your new spot. (The **midpoint** of two points has the average of their x values and of their y values.) This is reflecting a point through the pole.
- One **round** is a hop over pole `1`, then pole `2`, and so on up to pole `n`.
- There are no boundaries.

Write the function `finalSpot(x, y, k, poles)` (in Python and C: `final_spot`) that returns the two final coordinates.

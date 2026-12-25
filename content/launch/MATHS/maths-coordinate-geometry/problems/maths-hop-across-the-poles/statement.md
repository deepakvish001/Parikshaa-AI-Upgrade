On the school ground there are `n` poles, and pole `i` stands at `(a_i, b_i)`. Kabir starts at `(x, y)` for a drill.

A **hop over a pole** takes him to the other side of it: the pole ends up exactly in the middle of the straight line from his old spot to his new spot. (The **midpoint** of two points has the average of their x values and the average of their y values.) This is called reflecting a point through the pole.

One **round** is a hop over pole `1`, then pole `2`, and so on up to pole `n`. Kabir does `k` rounds.

**Find where Kabir stands at the end.** He may leave the ground; the map goes on in all directions.

Write the function `finalSpot(x, y, k, poles)` (in Python and C: `final_spot`) that returns the two coordinates.

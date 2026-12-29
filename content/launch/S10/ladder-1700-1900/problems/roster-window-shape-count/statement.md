Count the different shapes among all windows of `m` flights, and the windows with the most common shape.

The list gives the pilot badge of `n` flights in order: flight `i` has badge `p_i`. A **window** is a run of exactly `m` consecutive flights.

Two windows have the **same shape** if the badges of the first can be renamed, different badges to different badges, so that it becomes the second. For example `7 3 7` and `2 9 2` have the same shape, but `7 3 3` does not.

**Return the number of different shapes, and the number of windows that have the most common shape.**

Write the function `countShapes(p, m)` (in Python and C: `count_shapes`).

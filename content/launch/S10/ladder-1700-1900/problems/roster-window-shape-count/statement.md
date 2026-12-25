A flight log lists the captain of `n` flights in order. Flight `i` was flown by the pilot with badge `p_i`. A **window** is a run of exactly `m` consecutive flights.

Two windows have the **same shape** if the badges of the first can be renamed, different badges to different badges, so that it becomes the second. For example `7 3 7` and `2 9 2` have the same shape, but `7 3 3` does not.

**Find how many different shapes occur among all windows, and how many windows have the most common shape.**

Write the function `countShapes(p, m)` (in Python and C: `count_shapes`) that returns these two numbers.

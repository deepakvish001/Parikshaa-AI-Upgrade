A town has `n` delivery points and `m` **one-way** lanes, numbered 1 to `m` in the order given. Riders complain that they can go round in circles. A **loop** is a ride along lanes that returns to the point where it started.

The town may close **one** lane so that no loop is left.

**Find the smallest number of a lane whose closing leaves no loop.** If there is no loop now, print `0`. If closing any single lane is not enough, print `-1`.

Write the function `laneToClose(n, lanes)` (in Python and C: `lane_to_close`) that returns it.

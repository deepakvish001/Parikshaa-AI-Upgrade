**Find the smallest number of a lane whose closing leaves no loop.** If there is no loop now, print `0`. If closing any single lane is not enough, print `-1`.

- There are `n` delivery points and `m` **one-way** lanes, numbered 1 to `m` in the order given.
- A **loop** is a ride along lanes that returns to its starting point.
- Only **one** lane may be closed.

Write `laneToClose(n, lanes)` (in Python and C: `lane_to_close`) that returns it.

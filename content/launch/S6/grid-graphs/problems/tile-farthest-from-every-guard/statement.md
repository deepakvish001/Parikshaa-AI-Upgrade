A museum floor is a grid of `n` rows and `m` columns. `.` is floor, `#` is a wall and `G` is a floor tile where a guard stands.

A guard walks one tile up, down, left or right in one second. Guards walk on floor and guard tiles, never through walls. When an alarm rings at a tile, the guard who can get there soonest goes.

**Find the longest wait: the largest number of seconds, over all floor tiles, that the nearest guard needs.** If some floor tile cannot be reached by any guard, print `-1`.

Write the function `worstWait(floor)` (in Python and C: `worst_wait`) that returns this number.

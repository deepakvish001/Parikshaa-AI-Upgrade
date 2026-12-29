**Find the longest wait: the largest number of seconds, over all floor tiles, that the nearest guard needs.** If some floor tile cannot be reached by any guard, print `-1`.

- The floor is a grid of `n` rows and `m` columns. `.` is floor, `#` a wall and `G` a floor tile with a guard.
- A guard walks one tile up, down, left or right in one second, never through walls.

Write `worstWait(floor)` (in Python and C: `worst_wait`) that returns this number.

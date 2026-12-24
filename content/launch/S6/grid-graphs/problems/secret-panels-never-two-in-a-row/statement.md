A museum floor is a grid of `n` rows and `m` columns. `.` is floor, `#` is a wall, `S` is the start and `E` is the exit.

The night guard knows that walls hide secret panels. He may step **into a wall tile** at most `k` times in all. Each entry counts, even into a wall tile he has been in before. A panel is thin, so **he can never step from one wall tile straight into another**: after a wall tile his next tile must be floor, `S` or `E`.

He walks one tile up, down, left or right in one step. **Find the fewest steps from `S` to `E`.** If it cannot be done, print `-1`.

Write the function `shortestSneak(floor, k)` (in Python and C: `shortest_sneak`) that returns the number.

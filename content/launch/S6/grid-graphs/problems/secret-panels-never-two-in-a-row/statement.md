**Find the fewest steps from `S` to `E`.** If it cannot be done, print `-1`.

- The floor is a grid of `n` rows and `m` columns. `.` is floor, `#` a wall, `S` the start and `E` the exit.
- One step goes one tile up, down, left or right.
- You may step **into a wall tile** at most `k` times in all. Each entry counts, even into a wall tile visited before.
- **You can never step from one wall tile straight into another**: after a wall tile the next tile must be floor, `S` or `E`.

Write `shortestSneak(floor, k)` (in Python and C: `shortest_sneak`) that returns the number.

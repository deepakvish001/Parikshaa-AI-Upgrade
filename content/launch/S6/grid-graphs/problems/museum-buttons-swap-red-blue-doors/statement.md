A museum floor is a grid of `n` rows and `m` columns. `.` is floor, `#` is a wall, `S` is where you start, `E` is the exit, `R` is a red door, `B` is a blue door and `*` is a button.

At the start the **red doors are open and the blue doors are shut**. Every time you step **onto** a button, all doors swap: open ones shut and shut ones open. Stepping onto the same button again swaps them again.

You walk one square up, down, left or right in one step. You cannot enter a wall or a shut door. **Find the fewest steps from `S` to `E`.** If you cannot get there, print `-1`.

Write the function `fewestSteps(floor)` (in Python and C: `fewest_steps`) that returns the number.

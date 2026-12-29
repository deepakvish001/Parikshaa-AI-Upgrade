**Find the fewest steps from `S` to `E`.** If you cannot get there, print `-1`.

- The floor is a grid of `n` rows and `m` columns. `.` is floor, `#` a wall, `R` a red door, `B` a blue door and `*` a button.
- At the start the **red doors are open and the blue doors are shut**.
- Every time you step **onto** a button, all doors swap: open ones shut and shut ones open. Stepping onto the same button again swaps them again.
- One step goes one square up, down, left or right. You cannot enter a wall or a shut door.

Write `fewestSteps(floor)` (in Python and C: `fewest_steps`) that returns the number.

**Find the treasure that needs the fewest steps from `@`.**

- The map is a grid of `n` rows and `m` columns. `T` is a treasure, `#` a rock and `.` open ground. There is exactly one `@`, where you stand.
- One step goes one square up, down, left or right. You cannot enter a rock. You may walk over treasures.
- If several treasures need the same number of steps, take the smallest row, and among those the smallest column. Rows and columns are numbered from 1.

Write `nearestTreasure(map)` (in Python and C: `nearest_treasure`) that returns the row, the column and the number of steps.

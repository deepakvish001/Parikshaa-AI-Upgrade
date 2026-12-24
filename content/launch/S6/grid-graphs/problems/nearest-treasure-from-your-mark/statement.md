A treasure map is a grid of `n` rows and `m` columns. `@` is where you stand, `T` is a treasure, `#` is a rock and `.` is open ground. There is exactly one `@`.

You walk one square up, down, left or right in one step. You cannot enter a rock. You may walk over treasures.

**Find the treasure that needs the fewest steps.** If several need the same number of steps, take the one in the smallest row, and among those the smallest column. Rows and columns are numbered from 1.

Write the function `nearestTreasure(map)` (in Python and C: `nearest_treasure`) that returns the row, the column and the number of steps.

**Find the fewest planks you must lay to get from the top left cell to the school at the bottom right cell.** If the school cannot be reached, the answer is `-1`.

- The map has `r` rows and `c` columns. A `.` cell is dry and a `~` cell is under water. The start and the school are dry.
- Walking from a dry cell to a dry cell that shares a side with it is free.
- A **plank** takes you from the dry cell where you stand straight up, down, left or right to a dry cell **at most `L` cells away**. What lies under it, water or dry ground, does not matter.

Write `fewestPlanks(grid, L)` (in Python and C: `fewest_planks`) that returns the number.

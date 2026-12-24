After a flood, a village is a map of `r` rows and `c` columns. A `.` cell is dry and a `~` cell is under water. You start at the top left cell and must reach the school at the bottom right cell. Both are dry.

You can walk for free from a dry cell to a dry cell that shares a side with it. You can also **lay a plank**: from the dry cell where you stand, go straight up, down, left or right to a dry cell that is **at most `L` cells away**. What lies under the plank, water or dry ground, does not matter.

**Find the fewest planks you must lay.** If the school cannot be reached, the answer is `-1`.

Write the function `fewestPlanks(grid, L)` (in Python and C: `fewest_planks`) that returns the number.

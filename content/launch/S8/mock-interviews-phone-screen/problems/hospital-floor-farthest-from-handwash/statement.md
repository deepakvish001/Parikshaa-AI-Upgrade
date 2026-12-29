**Find the open floor cell whose number of steps to its nearest hand wash station is the largest.** Print its row, its column and the number of steps.

The floor is a grid of `r` rows and `c` columns. A cell is a wall `#`, open floor `.`, or a hand wash station `H`. A step goes up, down, left or right, never through a wall.

- If several cells tie, take the smallest row, then the smallest column.
- A cell that can reach no station is worse than any number: print it with `-1` steps.

Write the function `farthestSpot(r, c, grid)` (in Python and C: `farthest_spot`) that returns row, column and steps.

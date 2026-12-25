A school wants to paint a first-aid plus sign on a wall of square tiles. The wall has `r` rows and `c` columns. A tile is good (`.`) or cracked (`#`), and paint goes only on good tiles.

A **plus** has one centre tile and four arms: up, down, left and right. All four arms have the **same** number of tiles, which may be `0`. So a plus uses `1`, `5`, `9`, `13`, ... tiles.

**Find the plus with the most tiles. Give its number of tiles and the row and column of its centre.** Rows and columns start at 1. If several pluses are the biggest, take the centre in the smallest row, and then in the smallest column. If every tile is cracked, the answer is `0 0 0`.

Write the function `biggestPlus(wall)` (in Python and C: `biggest_plus`) that returns the three numbers.

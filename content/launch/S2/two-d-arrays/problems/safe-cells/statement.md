At the school fun fair, Class 7 runs a game called **Paani Bomb**. The ground is marked as a grid with `n` rows and `m` columns. Under some squares there is a hidden water balloon. On the planning sheet, a balloon square is written as `*` and a safe square as `.`.

Before the game starts, the class wants to put a card on every safe square. The card shows **how many of its 4 neighbours hide a balloon**. The neighbours of a square are the squares just above, below, left and right of it. Squares that only touch at a corner do not count, and a spot outside the ground does not count either.

**Print the sheet with every `.` replaced by its number.** A `*` stays a `*`.

Write the function `markCounts(g)`. It gets the grid `g`, one string per row, and returns a new grid of the same size. The program around it reads the input and prints the rows your function returns.

A safe square with no balloon around it gets `0`. A grid with no safe squares is printed as it is.

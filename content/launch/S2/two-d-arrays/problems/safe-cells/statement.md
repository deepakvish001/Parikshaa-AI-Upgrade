You get a grid with `n` rows and `m` columns, where `*` is a square with a hidden balloon and `.` is a safe square. For every safe square, find **how many of its 4 neighbours hide a balloon**. The neighbours are the squares just above, below, left and right. Squares that only touch at a corner do not count, and a spot outside the grid does not count either.

**Print the sheet with every `.` replaced by its number.** A `*` stays a `*`.

Write the function `markCounts(g)`. It gets the grid `g`, one string per row, and returns a new grid of the same size. The program around it reads the input and prints the rows your function returns.

A safe square with no balloon around it gets `0`. A grid with no safe squares is printed as it is.

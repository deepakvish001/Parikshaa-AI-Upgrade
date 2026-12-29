You get a grid with `n` rows and `m` columns. Row `r` is one event and column `c` is one house. The cell `g[r][c]` is the points of house `c` in event `r`, and a **penalty** is written as negative points. **Find the total points of every house**: the sum of each **column**, not of each row.

Write the function `columnTotals(g)`. It gets the grid `g` and returns an array of `m` numbers: box `c` holds the sum of column `c`. The program around it reads the input and prints the numbers your function returns, on one line with single spaces.

A total can be 0 or negative. Print it as it is.

It is sports day at Sunrise School. The school has `m` houses, and there are `n` events. After every event, the teacher writes down the **points of each house**. A house that breaks a rule gets a **penalty**, written as negative points.

The sheet is a grid with `n` rows and `m` columns. Row `r` is one event. Column `c` is one house. The cell `g[r][c]` is the points of house `c` in event `r`.

At the end of the day the principal wants **the total points of every house**. That is the sum of each **column** of the grid, not of each row.

Write the function `columnTotals(g)`. It gets the grid `g` and returns an array of `m` numbers: box `c` holds the sum of column `c`. The program around it reads the input and prints the numbers your function returns, on one line with single spaces.

A total can be 0 or negative. Print it as it is.

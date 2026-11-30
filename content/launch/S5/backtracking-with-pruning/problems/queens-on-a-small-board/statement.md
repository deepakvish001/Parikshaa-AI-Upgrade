The chess club of Kendriya Vidyalaya, Jabalpur has cardboard boards of many sizes. A board of size `n` has `n` rows and `n` columns. Iyer sir gives the club a puzzle for each size: put `n` queens on the board so that **no two queens attack each other**.

A queen attacks every cell in its row, in its column, and on both of its diagonals. So two queens may not share a row, a column, or a diagonal.

Since no two queens share a row, every row has exactly one queen. So a board is a list of `n` columns: the column of the queen in row `1`, then in row `2`, and so on. Rows and columns are numbered `1` to `n`.

For example, on a board of size `4` there are 2 ways: `2 4 1 3` and `3 1 4 2`. The first one has the queen of row `1` in column `2`, the queen of row `2` in column `4`, and so on.

**For each size, print the number of ways. Then print the first board in dictionary order of these column lists, or `none` if there is no way.** Dictionary order compares row `1` first, then row `2`, and so on; for size `4` the first board is `2 4 1 3`.

Write it as a recursive function `placeQueens(r, n, colOf, colUsed, d1, d2, first)` (in Python and C: `place_queens`; the starter shows the exact parameters in your language). Inside the code, rows and columns start at `0`. Rows `0` to `r − 1` already have a queen, and `colOf[i]` is the column of the queen in row `i`. Three arrays remember what is attacked: `colUsed[c]` for column `c`, `d1[r + c]` for one diagonal and `d2[r − c + n − 1]` for the other. The function tries every column `c` of row `r` from left to right, **skips it at once** if one of the three marks is set, and otherwise places the queen, sets the marks, calls itself for row `r + 1`, and clears the marks again. When every row has a queen, it keeps a copy of the board if it is the first one. It returns how many boards it found.

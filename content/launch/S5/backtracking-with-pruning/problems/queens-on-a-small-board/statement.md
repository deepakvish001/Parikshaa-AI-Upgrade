Count the ways to put `n` queens on an `n × n` board so that no two attack each other.

A queen attacks every cell in its row, its column and both diagonals. So each row has exactly one queen, and a board is the list of columns of the queens in row `1`, row `2`, and so on; rows and columns are numbered `1` to `n`. For size `4` there are 2 ways: `2 4 1 3` and `3 1 4 2`.

**For each size, print the number of ways. Then print the first board in dictionary order of these column lists, or `none` if there is no way.**

Write recursive `placeQueens(r, n, colOf, colUsed, d1, d2, first)` (in Python and C: `place_queens`; the starter shows exact parameters). In code, rows and columns start at `0`. Rows `0` to `r − 1` have a queen, `colOf[i]` being its column. `colUsed[c]`, `d1[r + c]` and `d2[r − c + n − 1]` mark attacks. Try columns `c` left to right, **skip at once** if any mark is set, else place, mark, recurse on row `r + 1`, unmark. When all rows are filled, keep a copy if it is the first. Return the number found.

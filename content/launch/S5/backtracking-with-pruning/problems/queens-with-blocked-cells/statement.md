Count the ways to put one queen in each row of an `n × n` board, on clean squares, with no two attacking.

`#` is a stained square where no queen may stand, and `.` is clean. A queen attacks every square in its column and on both diagonals. **A stain does not stop an attack:** queens with a stain between them still attack each other.

**Print the number of placements.** Two placements differ if some row has its queen in a different column. If there is none, print `0`.

Write recursive `countPlacements(row, cols, diag1, diag2)` (in Python and C: `count_placements`):

- rows `0` to `row - 1` already have a queen;
- `cols`, `diag1`, `diag2` are bitmasks: bit `c` is set when column `c` of this row is attacked along a column, the down-right diagonal, or the down-left diagonal;
- it returns the number of ways to fill rows `row` to `n - 1`.

Rows are filled top down, so recursion is at most `n + 1 = 13` deep.

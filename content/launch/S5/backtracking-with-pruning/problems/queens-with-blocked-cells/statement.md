At the school fest, Ishaan runs the chess club stall. His old `n × n` board has ink stains on some squares. A stained square is marked `#` and a clean square is marked `.`. No piece may stand on a stain.

Ishaan's puzzle: put `n` queens on the board, **one queen in each row**, all on clean squares, so that **no two queens attack each other**. A queen attacks every square in its column and on both of its diagonals.

**A stain is only ink.** It does not stop an attack. Two queens in the same column with a stain between them still attack each other. The same holds on a diagonal.

**Print how many placements there are.** Two placements are different if some row has its queen in a different column. If there is no placement, print `0`.

Write a recursive function `countPlacements(row, cols, diag1, diag2)` (in Python and C: `count_placements`):

- rows `0` to `row - 1` already hold a queen each;
- `cols`, `diag1` and `diag2` are bitmasks: bit `c` is set when column `c` of the current row is attacked along a column, along the diagonal going down to the right, or along the diagonal going down to the left;
- it returns the number of ways to place queens in rows `row` to `n - 1`.

The rows are filled from the top down, so the recursion is at most `n + 1 = 13` calls deep.

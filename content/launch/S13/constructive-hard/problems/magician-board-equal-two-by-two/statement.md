**Fill a board with `n` rows and `m` columns so that it is magic and the cell in row `r` and column `c` holds `x`.** If there are several, print any one of them.

- Each number from `1` to `n * m` is written exactly once.
- The board is **magic** when all three hold:
  - all rows have the same total;
  - all columns have the same total;
  - all blocks of 2 rows by 2 columns, made of neighbouring rows and neighbouring columns, have the same total.
- The three totals may differ from each other.
- Both `n` and `m` are even, and at least one of them is divisible by 4. A magic board always exists then.

Write the function `magicBoard(n, m, r, c, x)` (in Python and C: `magic_board`) that returns the board.

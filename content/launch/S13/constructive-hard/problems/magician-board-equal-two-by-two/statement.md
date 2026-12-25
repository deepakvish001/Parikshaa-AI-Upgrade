At a mela in Ujjain, magician Rukhsana draws a board with `n` rows and `m` columns. She writes each number from `1` to `n * m` on it exactly once. Her board is **magic** when all three hold:

- all rows have the same total;
- all columns have the same total;
- all blocks of 2 rows by 2 columns, made of neighbouring rows and neighbouring columns, have the same total.

The three totals may differ from each other. A guest then picks a cell and a number: the cell in row `r` and column `c` must hold the number `x`.

**Fill the board so that it is magic and the guest's cell holds `x`.** Both `n` and `m` are even, and at least one of them is divisible by 4. A magic board always exists then. If there are several, print any one of them.

Write the function `magicBoard(n, m, r, c, x)` (in Python and C: `magic_board`) that returns the board.

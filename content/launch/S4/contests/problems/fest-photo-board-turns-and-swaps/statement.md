**Find the board after all the changes.** Write the function `finalBoard(board, kind, x, y)` (in Python and C: `final_board`) that returns its rows from top to bottom. Change `i` is `kind[i]` with numbers `x[i]` and `y[i]`; for `T` both are `0`.

A board has `R` rows and `C` columns of lowercase letters. `q` changes follow, one after another:

- `T`: turn the whole board a quarter turn **clockwise**. `R` rows and `C` columns become `C` rows and `R` columns.
- `R x y`: swap row `x` and row `y`.
- `C x y`: swap column `x` and column `y`.

Rows are numbered from the top and columns from the left, both from `1`, **on the board as it is at that moment**. `x` and `y` may be equal, and then nothing changes.

For the college fest, photos hang on a board in `R` rows and `C` columns. Each photo is marked with a lowercase letter.

The volunteers then make `q` changes, one after another. A change is one of these:

- `T`: turn the whole board a quarter turn **clockwise**. A board with `R` rows and `C` columns now has `C` rows and `R` columns.
- `R x y`: swap row `x` and row `y`.
- `C x y`: swap column `x` and column `y`.

Rows are numbered from the top and columns from the left, both from `1`, **on the board as it is at that moment**. `x` and `y` may be equal, and then nothing changes.

**Find the board after all the changes.**

Write the function `finalBoard(board, kind, x, y)` (in Python and C: `final_board`) that returns its rows from top to bottom. Change `i` is `kind[i]` with numbers `x[i]` and `y[i]`; for `T` both numbers are `0`.

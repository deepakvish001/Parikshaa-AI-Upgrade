The costume room of a drama troupe has `r` shelves and `c` kinds of costume. A sheet once said how many costumes of each kind lie on each shelf. The sheet is torn, and only this is left:

- shelf `i` holds exactly `rowNeed[i]` costumes,
- there are exactly `colNeed[j]` costumes of kind `j`,
- shelf `i` has at most `cap[i][j]` costumes of kind `j`.

A **filling** gives every cell a whole number from `0` to `cap[i][j]` so that all totals are right.

**For every cell, find out whether all fillings have the same number there.** Give that number, or `-1` if two fillings differ in this cell. If no filling exists, say so.

Write the function `fixedCells(r, c, rowNeed, colNeed, cap)` (in Python and C: `fixed_cells`). It returns the answers row by row, or an empty result if there is no filling (in C it returns `0`, else it fills `out` and returns `1`).

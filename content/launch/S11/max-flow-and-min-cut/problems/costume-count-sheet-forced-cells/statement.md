A table has `r` shelves and `c` kinds of costume, and each cell is the number of costumes of one kind on one shelf. **For every cell, find out whether all fillings have the same number there.** Give that number, or `-1` if two fillings differ in this cell. If no filling exists, say so.

- Shelf `i` holds exactly `rowNeed[i]` costumes.
- There are exactly `colNeed[j]` costumes of kind `j`.
- Shelf `i` has at most `cap[i][j]` costumes of kind `j`.
- A **filling** gives every cell a whole number from `0` to `cap[i][j]` so that all totals are right.

Write the function `fixedCells(r, c, rowNeed, colNeed, cap)` (in Python and C: `fixed_cells`). It returns the answers row by row, or an empty result if there is no filling (in C it returns `0`, else it fills `out` and returns `1`).

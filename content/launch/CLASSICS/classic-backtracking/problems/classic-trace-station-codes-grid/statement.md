In an old railway cabin, a signal board shows capital letters in `R` rows and `C` columns. The station master Imran has a list of station codes, and he wants to know which of them can be traced on the board.

A code can be **traced** if you can start on any cell, spell it one letter per cell, and always step to the cell just above, below, left or right. **No cell may be used twice in one code.** Different codes may use the same cells.

**Return the codes of the list that can be traced, in the order of the list.**

Write the function `tracedCodes(grid, words)` (in Python: `traced_codes`). The codes in the list are all different.

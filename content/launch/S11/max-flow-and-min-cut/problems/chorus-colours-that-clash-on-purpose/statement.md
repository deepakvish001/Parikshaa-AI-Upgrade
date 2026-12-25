A drama troupe's chorus stands on stage in a grid of `r` rows and `c` columns. The costume room must give every dancer either a **white** or a **red** costume. There is plenty of both.

The dancer in row `i`, column `j` earns `white[i][j]` claps in white, or `red[i][j]` claps in red. The audience also loves contrast. Two dancers who stand next to each other earn extra claps if their colours are **different**: `across[i][j]` for columns `j` and `j + 1` of row `i`, and `down[i][j]` for rows `i` and `i + 1` of column `j`. Diagonal neighbours do not count.

**Choose a colour for every dancer so that the total number of claps is as large as possible, and return that total.**

Write the function `mostApplause(white, red, across, down)` (in Python and C: `most_applause`).

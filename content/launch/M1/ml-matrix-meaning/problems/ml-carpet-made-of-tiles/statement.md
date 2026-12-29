Compute $Y = MX$, where the big table `M` is given only as blocks (**tiles**).

`M` has `R` rows of tiles and `C` columns of tiles. Tiles in tile row $i$ are `heights[i]` high; tiles in tile column $j$ are `widths[j]` wide. Counting starts at 0. A tile is one of:

- **full**: a table of numbers;
- **plain**: `c` times the identity (`c` on the middle line, 0 elsewhere); always square;
- **empty**: all zeros.

`X` has one row per column of `M` and `k` columns. Cut `X` across into pieces $X_0, X_1, \ldots$ of `widths[0]`, `widths[1]`, ... rows. $Y$ comes in pieces of `heights[0]`, `heights[1]`, ... rows:

$$Y_i = \sum_{j=0}^{C-1} M_{ij} X_j$$

**Write `carpet_times(heights, widths, tiles, X)`.** `heights` and `widths` are lists of whole numbers. `tiles` is a dictionary: `tiles[(i, j)]` is a 2-D float array for a full tile and a plain `float` `c` for a plain tile; a missing place is empty. `X` is a 2-D float array.

**Return `Y` as a 2-D array with all its rows.** Do not change the inputs.

`M` may have 60000 rows and 60000 columns, 3.6 billion numbers, so it cannot be built.

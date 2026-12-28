A weaver's plan for a big carpet is a table `M` cut into **tiles**. It has `R` rows of tiles and `C` columns of tiles. All tiles in tile row $i$ are `heights[i]` numbers high, all tiles in tile column $j$ are `widths[j]` numbers wide; the sizes may differ from row to row and from column to column. Counting starts at 0.

There are three kinds of tile:

- **full**: a table of numbers
- **plain**: `c` times the identity: `c` on its middle line and 0 elsewhere; such a tile is always square
- **empty**: all numbers are 0

The wool list `X` has one row for each column of `M` and `k` columns. Cut `X` across into pieces $X_0, X_1, \ldots$ of `widths[0]`, `widths[1]`, ... rows. Then the answer $Y = MX$ comes in pieces too, of `heights[0]`, `heights[1]`, ... rows:

$$Y_i = \sum_{j=0}^{C-1} M_{ij} X_j$$

**Write `carpet_times(heights, widths, tiles, X)`.** `heights` and `widths` are lists of whole numbers. `tiles` is a dictionary: `tiles[(i, j)]` is a 2-D float array for a full tile and a plain `float` `c` for a plain tile; a place that is not in it is empty. `X` is a 2-D float array. Return `Y` as a 2-D array with all its rows. Do not change the inputs.

`M` may have 60000 rows and 60000 columns: that would be 3.6 billion numbers, so it can not be built.

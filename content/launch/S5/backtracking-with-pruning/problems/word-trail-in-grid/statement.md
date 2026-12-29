For each word, check whether it can be traced through neighbouring cells of a letter grid.

The grid has `r` rows and `c` columns, one lowercase letter per cell. A word is **found** if it can be traced as a trail:

- start on any cell with the first letter;
- each next letter is in a **side neighbour** (up, down, left, right) of the previous cell; diagonals do not count;
- **no cell is used twice** in one trail.

For example, on

```text
chai
pohe
dosa
```

`poha` is found (`p`, `o`, `h` in the middle row, then up to `a`). `hoho` is not: the second `o` would have to be the first `o` again, or a corner neighbour of the last `h`.

**For each word, print `YES` or `NO`.** Each word is checked on the original grid.

Write recursive `traceFrom(grid, word, k, i, j)` (in Python and C: `trace_from`; the starter shows exact parameters): can `word[k..]` be traced from cell `(i, j)`? Return false if the cell is off the grid or is not `word[k]`. **Write `#` into the cell** before trying the 4 neighbours for `word[k + 1]`, and **write the letter back** after. A second function `hasTrail(grid, word, have)` (in Python and C: `has_trail`) first checks the grid has each letter of the word often enough (`have` counts the grid's letters), then tries every start cell.

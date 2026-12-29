A page has `r` rows and `c` columns of letters. A `k × k` block of the page is **hidden** if, after turning it by 180 degrees, it is equal to some `k × k` block of the original page. Only the places of the letters change; the letters themselves do not turn.

That other block may be anywhere: it may overlap the first one, or be the same one.

**Find the largest `k` for which a hidden block exists, and the top row and left column of that block.** If there are several hidden blocks of this size, take the one with the smallest row, then the smallest column.

Write the function `upsideSquare(page)` (in Python and C: `upside_square`) that returns `k`, the row and the column. Rows and columns start at 1.

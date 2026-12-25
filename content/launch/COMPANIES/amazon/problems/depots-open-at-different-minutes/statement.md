A town is a grid with `R` rows and `C` columns. In a cell, `.` is a street block and `#` is a lake. A delivery company has `k` depots. Depot `i` stands in the street block at row `r[i]`, column `c[i]`, and starts working at minute `t[i]`.

From minute `t[i]`, the area of depot `i` grows from its own block: every minute it moves one step up, down, left or right, never into a lake. So it reaches a block at minute `t[i] + d`, where `d` is the fewest steps from the depot to that block.

**Every block belongs to the depot that reaches it first.** If several depots reach it at the same minute, the depot with the smallest number wins. A block that no depot can reach belongs to nobody.

**For every depot, find how many blocks belong to it.** A depot may own nothing: another depot can reach its block before it starts.

Write the function `serveCounts(grid, r, c, t)` (in Python and C: `serve_counts`) that returns the `k` counts.

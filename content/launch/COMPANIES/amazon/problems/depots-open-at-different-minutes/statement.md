Count how many street blocks each depot reaches first, when depots start at different minutes. The town is a grid with `R` rows and `C` columns: `.` is a street block and `#` is a lake. Depot `i` of `k` stands in the block at row `r[i]`, column `c[i]`, and starts at minute `t[i]`.

From minute `t[i]`, its area grows from its own block: every minute one step up, down, left or right, never into a lake. So it reaches a block at minute `t[i] + d`, where `d` is the fewest steps from the depot to that block.

**Every block belongs to the depot that reaches it first.** If several reach it at the same minute, the smallest number wins. A block that no depot can reach belongs to nobody.

**For every depot, find how many blocks belong to it.** A depot may own nothing: another can reach its block before it starts.

Write the function `serveCounts(grid, r, c, t)` (in Python and C: `serve_counts`) that returns the `k` counts.

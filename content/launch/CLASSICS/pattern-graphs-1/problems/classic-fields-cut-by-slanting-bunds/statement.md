Count the pieces that diagonal walls cut a square into. A farm is a square of `n × n` equal plots. Some plots have a **bund** (a thin mud wall) that runs straight from one corner of the plot to the opposite corner. Water cannot cross a bund.

The map has `n` rows of `n` characters:

- `.` : no bund in this plot,
- `/` : a bund from the bottom-left corner to the top-right corner,
- `\` : a bund from the top-left corner to the bottom-right corner.

**Count the separate pieces of land the farm is cut into.** Two points are in the same piece if water can flow from one to the other without crossing a bund or leaving the farm. Water cannot squeeze through a point where bunds meet.

Write the function `countPieces(grid)` (in Python and C: `count_pieces`) that returns this number.

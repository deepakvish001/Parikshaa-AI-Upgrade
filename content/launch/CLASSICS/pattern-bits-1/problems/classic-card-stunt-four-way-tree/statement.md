**Print the four-way tree of an `n × n` grid level by level.** `n` is a power of two, and each cell holds `0` or `1`.

A node stands for a square block of cells; the root is the whole grid.

- If all cells in the block are equal, the node is a **leaf**, written as `0` or `1`.
- Otherwise the node is written as `*`, and the block is cut into four equal squares. Its four children come in this order: **top-left, top-right, bottom-left, bottom-right**.

Level 0 is the root. Each level is one line: its nodes written next to each other without spaces, in the order of their parents, and the children of one parent in the order above.

Write the function `fourWay(rows)` (in Python and C: `four_way`) that returns the lines of the tree from the top.

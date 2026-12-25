For the Diwali match, the crowd in one stand does a card stunt. The stand is a square of `n × n` seats, where `n` is a power of two, and each seat holds up a card: `0` (blue) or `1` (orange).

The stand is described as a **four-way tree**. A node stands for a square block of seats; the root is the whole stand.

- If all cards in the block are equal, the node is a **leaf**, written as `0` or `1`.
- Otherwise the node is written as `*`, and the block is cut into four equal squares. Its four children come in this order: **top-left, top-right, bottom-left, bottom-right**.

**Print the tree level by level.** Level 0 is the root. Each level is one line: its nodes written next to each other without spaces, in the order of their parents, and the children of one parent in the order above.

Write the function `fourWay(rows)` (in Python and C: `four_way`) that returns the lines of the tree from the top.

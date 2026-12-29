**Find the largest width among all rows of a binary tree.** The **width** of a row is the number of slots from its leftmost node to its rightmost node, both included; the empty slots in between are counted too.

Node `1` is the root. If a node is in slot `p` of its row, its left child is in slot `2p` of the next row and its right child in slot `2p + 1`. The answer is never more than `2·10^9`, but the slot numbers themselves can be far larger.

Write the function `widestRow(n, left, right)` (in Python and C: `widest_row`) that returns this width.

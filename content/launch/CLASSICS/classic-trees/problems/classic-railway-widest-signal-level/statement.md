A railway control room draws its track map as a binary tree. Junction `1` is at the top. Below a junction there may be a left junction and a right junction, one row lower. The board has a fixed slot for every possible place: if a junction is in slot `p` of its row, its left junction is in slot `2p` of the next row and its right junction in slot `2p + 1`.

The **width** of a row is the number of slots from its leftmost junction to its rightmost junction, both included. The empty slots in between are counted too.

**Find the largest width among all rows.** The answer is never more than `2·10^9`, but the slot numbers themselves can be far larger.

Write the function `widestRow(n, left, right)` (in Python and C: `widest_row`) that returns this width.

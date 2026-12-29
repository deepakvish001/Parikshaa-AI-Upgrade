Decide whether a binary tree is filled row by row with no gaps. Each mentor has at most two juniors, one on the **left** and one on the **right**, and the head student is at the top.

The chart is **filled properly** if every row is full, except perhaps the last one, and the last row stands as far left as possible. In other words, reading row by row and left to right, no student appears after the first empty place.

**Decide whether the chart is filled properly.** Write `isComplete(n, left, right)` (in Python and C: `is_complete`): student `1` is the head, `left[i]` and `right[i]` are the juniors of student `i`, `0` for none. Return true or false. The chart can be very deep.

In a hostel, each mentor guides at most two juniors: one on the **left** and one on the **right** of the chart. The head student is at the top, so the chart is a binary tree.

The warden calls the chart **filled properly** if every row is full, except perhaps the last one, and the students of the last row stand as far left as possible. In other words, reading the chart row by row and left to right, no student appears after the first empty place.

**Decide whether the chart is filled properly.** Write `isComplete(n, left, right)` (in Python and C: `is_complete`): student `1` is the head, `left[i]` and `right[i]` are the juniors of student `i`, `0` for none. Return true or false. The chart can be very deep.

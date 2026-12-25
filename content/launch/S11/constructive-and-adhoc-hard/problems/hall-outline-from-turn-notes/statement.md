A surveyor walked once around the outer wall of a hall, seen from above, and came back to where he started. The wall has `n` corners. At every corner it turns by exactly a right angle, and it never crosses or touches itself.

His notebook holds only the turns, in walking order: `s_i` is `L` if he turned **left** at corner `i`, and `R` if he turned **right**. All lengths are lost. He may have walked round the hall in either direction.

**Draw any hall that matches the notebook, or say that no hall can.** Give the corners `(x_i, y_i)` in order, with integer coordinates from `−10^9` to `10^9`. The x axis points east and the y axis north.

The drawing is correct when every wall from corner `i` to corner `i+1` (and from corner `n` back to corner `1`) is parallel to an axis, the turn made at corner `i` is `s_i`, and no two walls meet, except two neighbouring walls at their common corner.

Write the function `hallOutline(s)` (in Python and C: `hall_outline`) that returns the corners, or nothing (in Python `None`, in C `0`) if there is no such hall. In C it writes the coordinates into `x` and `y` and returns `1`.

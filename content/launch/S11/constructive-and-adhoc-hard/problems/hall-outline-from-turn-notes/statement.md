Draw any hall whose corner turns match a notebook, or say that no hall can.

- A hall's outer wall has `n` corners. It turns by exactly a right angle at every corner and never crosses or touches itself.
- `s_i` is `L` if a surveyor walking around it turned **left** at corner `i`, `R` if **right**. He may have walked either way round.
- Give corners `(x_i, y_i)` in order, integers from `−10^9` to `10^9`. The x axis points east, y north.

The drawing is correct when every wall from corner `i` to `i+1` (and from `n` back to `1`) is parallel to an axis, the turn at corner `i` is `s_i`, and no two walls meet, except neighbouring walls at their common corner.

Write the function `hallOutline(s)` (in Python and C: `hall_outline`). **Return the corners, or nothing (Python `None`, C `0`) if there is no such hall.** In C write coordinates into `x` and `y` and return `1`.

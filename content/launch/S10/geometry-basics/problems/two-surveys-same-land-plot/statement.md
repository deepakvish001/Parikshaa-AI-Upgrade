Decide whether two lists of boundary posts describe exactly the same plot, at the same place.

Each list was made by walking once around the boundary. The boundary is a simple polygon: its sides never cross or touch each other, except neighbouring sides at their shared corner.

A list may start at any post and go clockwise or anticlockwise. Besides every corner, it may also hold posts that stand in the middle of a straight side.

A plot moved to another place is not the same.

**Return `true` or `false`** (in Python `True` or `False`, in C `1` or `0`).

Write the function `sameLand(ax, ay, bx, by)` (in Python and C: `same_land`). The first list is `(ax[i], ay[i])`, the second is `(bx[i], by[i])`.

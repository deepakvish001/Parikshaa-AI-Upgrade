Two teams surveyed a land plot. Each team walked once around the boundary and wrote down the posts in the order it met them. The boundary is a simple polygon: its straight sides never cross or touch each other, except neighbouring sides at their shared corner.

A team may have started at any post and walked in either direction, clockwise or anticlockwise. Besides every corner, a team may also have written posts that stand in the middle of a straight side.

**Decide whether the two lists describe exactly the same plot, at the same place.** A plot moved to another place is not the same.

Write the function `sameLand(ax, ay, bx, by)` (in Python and C: `same_land`). The first list of posts is `(ax[i], ay[i])`, the second is `(bx[i], by[i])`. Return `true` or `false` (in Python `True` or `False`, in C `1` or `0`).

At the toy-robot fair, the floor is a plane with integer coordinates. A charging mat covers every point `(x, y)` with `|x - cx| + |y - cy| ≤ r`, so it is a square standing on one corner. A robot stall is the painted rectangle from `(x1, y1)` to `(x2, y2)`, with sides parallel to the axes.

**Find twice the area of the part of the stall that the mat covers.** Twice the area is always a whole number. There are several test cases.

Write the function `sharedArea(cx, cy, r, x1, y1, x2, y2)` (in Python and C: `shared_area`) that returns it.

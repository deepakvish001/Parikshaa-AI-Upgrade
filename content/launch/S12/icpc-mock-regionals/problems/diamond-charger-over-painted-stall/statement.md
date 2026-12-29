**Find twice the area of the part of a rectangle that a diamond covers.** Twice the area is always a whole number. There are several test cases.

- The plane has integer coordinates.
- The diamond (a charging mat) covers every point `(x, y)` with `|x - cx| + |y - cy| ≤ r`. So it is a square standing on one corner.
- The rectangle (a robot stall) goes from `(x1, y1)` to `(x2, y2)`, with sides parallel to the axes.

Write the function `sharedArea(cx, cy, r, x1, y1, x2, y2)` (in Python and C: `shared_area`) that returns it.

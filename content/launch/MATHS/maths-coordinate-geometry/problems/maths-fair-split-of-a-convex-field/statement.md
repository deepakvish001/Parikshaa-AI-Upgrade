A field has `n` corners, given in order as you walk around its boundary, either way round. The field is **convex**: every inside angle is less than 180°, so a straight line between two corners stays inside it.

The **shoelace formula** gives twice the area of a polygon with corners `(x1,y1), ..., (xm,ym)` in order: it is the absolute value of the sum of `x_i·y_(i+1) − x_(i+1)·y_i`, where after corner `m` comes corner `1`. It is always a whole number.

Two brothers build one straight bund from corner `1` to corner `k`, with `3 ≤ k ≤ n−1`. One part has corners `1..k`, the other has corners `k..n` and `1`.

**Find `k` so that the two parts are as equal as possible, and the difference of twice their areas.** If two values of `k` are equally good, take the smaller.

Write the function `fairBund(x, y)` (in Python and C: `fair_bund`).

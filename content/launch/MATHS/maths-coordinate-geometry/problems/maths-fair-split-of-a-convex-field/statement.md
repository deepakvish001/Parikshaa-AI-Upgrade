A convex field is cut by one straight line from corner `1` to corner `k`. **Find `k` so that the two parts are as equal as possible, and print `k` with the difference of twice their areas.**

- The field has `n` corners, given in order around the boundary, clockwise or anticlockwise.
- **Convex** means every inside angle is less than 180°, so a line between two corners stays inside.
- `3 ≤ k ≤ n−1`. One part has corners `1..k`, the other has corners `k..n` and `1`.
- If two values of `k` are equally good, take the smaller.

**Shoelace formula:** twice the area of a polygon `(x1,y1), ..., (xm,ym)` is the absolute value of the sum of `x_i·y_(i+1) − x_(i+1)·y_i`, where after corner `m` comes corner `1`. It is always a whole number.

Write the function `fairBund(x, y)` (in Python and C: `fair_bund`).

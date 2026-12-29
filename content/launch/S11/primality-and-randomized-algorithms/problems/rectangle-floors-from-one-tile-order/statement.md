`N` square tiles must all be used in one full rectangle of `a` rows and `b` columns, so `a × b = N`. **For each of `t` orders, print the number of shapes and the number of unbroken shapes.**

- Turning a rectangle does not give a new shape, so count only `a ≤ b`.
- A shape is **unbroken** if `a` and `b` have no common divisor larger than 1.

Write the function `floorShapes(N)` (in Python and C: `floor_shapes`).

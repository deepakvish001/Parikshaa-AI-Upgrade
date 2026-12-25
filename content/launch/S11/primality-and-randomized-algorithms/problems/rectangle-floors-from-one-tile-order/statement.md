A tile maker receives an order of exactly `N` square tiles of one size. The tile layer must use all of them in one full rectangle of `a` rows and `b` columns, so `a × b = N`. Turning a rectangle does not give a new shape, so count only `a ≤ b`.

A shape is called **unbroken** if `a` and `b` have no common divisor larger than 1. So an unbroken floor cannot be cut into equal square blocks larger than one tile.

**For each order, print the number of shapes and the number of unbroken shapes.**

Write the function `floorShapes(N)` (in Python and C: `floor_shapes`). You get `t` orders.

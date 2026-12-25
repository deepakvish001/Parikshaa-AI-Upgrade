A wedding hall floor is a square of `N × N` tiles. `x` is a stained tile, `.` is a clean tile and `#` is a pillar. You hide the stains with square mats of side 1, 2 or 3. One mat of side `k` costs `pk` rupees (`p1`, `p2`, `p3`), and you may buy as many as you like. A price of 0 means that size is not sold.

A mat must lie fully inside the hall, edges along the tiles. It **may cover clean tiles**, but it must not touch a pillar, and two mats must not overlap.

**Find the lowest total price that covers every stained tile, or -1 if it cannot be done.**

Write the function `cheapestMats(floor, price)` (in Python and C: `cheapest_mats`); `price` holds `p1, p2, p3`.

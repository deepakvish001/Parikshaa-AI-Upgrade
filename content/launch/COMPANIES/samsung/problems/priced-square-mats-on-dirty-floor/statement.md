A floor is `N × N` tiles: `x` stained, `.` clean, `#` a pillar. You have square mats of side 1, 2 or 3; one mat of side `k` costs `pk` rupees (`p1`, `p2`, `p3`), and you may buy as many as you like. **Find the lowest total price that covers every stained tile, or -1 if it cannot be done.**

- A price of 0 means that size is not sold.
- A mat must lie fully inside the floor, edges along the tiles.
- It **may cover clean tiles**, but must not touch a pillar.
- Two mats must not overlap.

Write the function `cheapestMats(floor, price)` (in Python and C: `cheapest_mats`); `price` holds `p1, p2, p3`.

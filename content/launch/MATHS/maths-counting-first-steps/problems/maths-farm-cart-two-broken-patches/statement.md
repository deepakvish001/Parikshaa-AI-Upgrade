A farm is a grid of plots with `h` rows and `w` columns. A cart starts on plot `(1, 1)` and must reach plot `(h, w)`. In one move it goes one plot **down** (row + 1) or one plot **right** (column + 1).

Each day two plots are soft with mud, `(r1, c1)` and `(r2, c2)`, and the cart may not step on either. Both may name the same plot. There are `q` days, and every day is a fresh field with only its own two plots.

**For every day, count the different routes of the cart, modulo `1000000007`** (the remainder after dividing by it). Two routes differ if their lists of plots differ.

Write the function `cartRoutes(h, w, days)` (in Python and C: `cart_routes`) that returns one count for each day.

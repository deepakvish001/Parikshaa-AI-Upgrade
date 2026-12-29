A grid of plots has `h` rows and `w` columns. A cart goes from plot `(1, 1)` to plot `(h, w)`, moving one plot **down** (row + 1) or one plot **right** (column + 1) each time. **For each of `q` days, count the different routes modulo `1000000007`** (the remainder after dividing by it).

- Each day two plots `(r1, c1)` and `(r2, c2)` are muddy, and the cart may not step on either.
- Both may name the same plot.
- Every day is independent, with only its own two muddy plots.
- Two routes differ if their lists of plots differ.

Write the function `cartRoutes(h, w, days)` (in Python and C: `cart_routes`) that returns one count for each day.

On a film set, the floor for a group shot is marked as a square grid with `k` rows and `k` columns. Row 1 is nearest to the camera's top edge, and column 1 is at its left edge. There are `k` actors, numbered `1` to `k`.

The director gives two lists of rules:

- an **above** rule `a b`: actor `a` must stand in a row strictly above the row of actor `b`;
- a **left** rule `a b`: actor `a` must stand in a column strictly to the left of the column of actor `b`.

**Fill the grid so that every actor stands in exactly one cell, no cell has two actors, and all rules hold.** An empty cell is written as `0`. Two actors may share a row or a column if no rule forbids it. If no grid can satisfy the rules, report that.

Write the function `placeActors(k, above, left)` (in Python and C: `place_actors`).

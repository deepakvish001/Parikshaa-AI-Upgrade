A godown floor is a flat plane. Its packing wall is the line `y = 0`. Shelf `i` stands at the point `(x[i], y[i])`, and a helper walks from it to the packing table `w[i]` times a day, each time in a **straight line**.

The table must stand **on the wall**, at a point `(p, 0)`. `p` can be any real number. The daily walking is the sum of `w[i]` times the distance from shelf `i` to the table, over all shelves.

**Find the smallest possible daily walking.** Only one-way trips are counted.

Write the function `bestTableCost(x, y, w)` (in Python and C: `best_table_cost`) that returns this value.

**Find the smallest possible daily walking.** A packing table must stand on the line `y = 0`, at a point `(p, 0)`, where `p` can be any real number.

- Shelf `i` is at the point `(x[i], y[i])`.
- A helper walks from shelf `i` to the table `w[i]` times a day, each time in a **straight line**. Only one-way trips are counted.
- The daily walking is the sum, over all shelves, of `w[i]` times the distance from shelf `i` to the table.

Write the function `bestTableCost(x, y, w)` (in Python and C: `best_table_cost`) that returns this value.

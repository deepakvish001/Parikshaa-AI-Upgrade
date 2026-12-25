In a hospital hall, `n` straight cables hang from one hook. Put the hook at `(0, 0, 0)`. Cable `i` ends at the integer point `a_i = (x_i, y_i, z_i)`, so the cable is a **vector**.

Two vectors `a` and `b` have:
- the **dot product** `a · b = x_a·x_b + y_a·y_b + z_a·z_b`, a number;
- the **cross product** `a × b = (y_a·z_b − z_a·y_b, z_a·x_b − x_a·z_b, x_a·y_b − y_a·x_b)`, a vector.

The flat sheet between two cables is the parallelogram with sides `a` and `b`. Its area is the length of `a × b`, so its **squared area** is the sum of the squares of the three parts of `a × b`.

**Add up the squared area over all pairs of cables `i < j`, and print it modulo `10^9 + 7`.**

Write the function `sheetTotal(points)` (in Python and C: `sheet_total`).

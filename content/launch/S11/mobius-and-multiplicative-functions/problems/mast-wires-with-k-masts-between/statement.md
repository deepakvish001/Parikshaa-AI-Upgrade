A radio company has put one mast at every point `(x, y)` with `0 ≤ x < n` and `0 ≤ y < m`. A **wire** is a straight segment joining two different masts. The wire `{P, Q}` is the same as `{Q, P}`. It **passes** every mast that lies strictly between its two ends.

**For each of `q` fields, count the wires that pass exactly `k` masts, modulo `1000000007`.** If there is no such wire, the answer is `0`.

Write the function `countWires(n, m, k)` (in Python and C: `count_wires`) for one field.

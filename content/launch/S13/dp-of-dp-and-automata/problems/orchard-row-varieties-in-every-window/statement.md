**Count the rows of `n` trees in which every `w` trees that stand one after another have at least `t` different varieties**, modulo `1000000007`.

- Each place in the row gets one of `k` varieties. There is no limit on the trees of a variety.
- If the row has fewer than `w` trees, there is no such group, and every row is fine.
- Two rows are different if some place has different varieties.

Write the function `countRows(n, w, t, k)` (in Python and C: `count_rows`) that returns this number.

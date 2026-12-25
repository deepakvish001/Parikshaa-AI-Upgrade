An exam hall has `r` rows with `c` seats in each row. There are `k` sets of question papers, numbered `1` to `k`. The invigilator hands them out seat by seat: row 1 from left to right, then row 2 from left to right, and so on. The sets go `1, 2, ..., k, 1, 2, ...` without restarting at a new row.

Two students are **neighbours** if they sit side by side in one row, or one directly behind the other.

You get `t` halls. For each, **count the pairs of neighbours who got the same set.**

Write the function `samePairs(r, c, k)` (in Python and C: `same_pairs`) that returns this count for one hall.

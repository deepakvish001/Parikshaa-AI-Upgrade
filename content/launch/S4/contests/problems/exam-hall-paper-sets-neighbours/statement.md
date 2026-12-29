**For each hall, count the pairs of neighbours who got the same set.** Write the function `samePairs(r, c, k)` (in Python and C: `same_pairs`) that returns this count for one hall.

A hall has `r` rows of `c` seats. Question paper sets are numbered `1` to `k` and handed out seat by seat: row 1 left to right, then row 2 left to right, and so on. The sets go `1, 2, ..., k, 1, 2, ...` without restarting at a new row. **Neighbours** are 2 students side by side in one row, or one directly behind the other. You get `t` halls.

Keep the grid 1-based: rows 1 to `n`, columns 1 to `m`. The value in row `i` and column `j` is `a[i][j]`. Make a table `P` of size `(n+1) × (m+1)`, where row 0 and column 0 are all 0.

`P[i][j]` is the total of the **top-left rectangle**: every cell from `(1, 1)` to `(i, j)`. So `P[2][3]` is the sum of rows 1 to 2 and columns 1 to 3.

Here is the tea estate, 4 rows and 5 columns, in kg:

| a | c1 | c2 | c3 | c4 | c5 |
|---|---|---|---|---|---|
| r1 | 4 | 2 | 7 | 1 | 3 |
| r2 | 6 | 5 | 2 | 8 | 1 |
| r3 | 3 | 9 | 4 | 2 | 6 |
| r4 | 7 | 1 | 5 | 3 | 2 |

And here is its prefix table, without row 0 and column 0:

| P | c1 | c2 | c3 | c4 | c5 |
|---|---|---|---|---|---|
| r1 | 4 | 6 | 13 | 14 | 17 |
| r2 | 10 | 17 | 26 | 35 | 39 |
| r3 | 13 | 29 | 42 | 53 | 63 |
| r4 | 20 | 37 | 55 | 69 | 81 |

Check: `P[2][2]` covers 4 + 2 + 6 + 5 = 17, and `P[4][5] = 81` is the whole estate.

**Building the table.** Each cell comes from 3 cells you already have:

**P[i][j] = a[i][j] + P[i-1][j] + P[i][j-1] - P[i-1][j-1]**

Fill it row by row, left to right, so the cell above and the cell to the left are always ready. That is 1 pass: O(n·m) time and memory.

**Answering a query.** The sum of the rectangle from top-left `(r1, c1)` to bottom-right `(r2, c2)` is:

**sum = P[r2][c2] - P[r1-1][c2] - P[r2][c1-1] + P[r1-1][c1-1]**

That is 4 reads. With `q` queries the total is **O(n·m + q)**. A loop over each rectangle costs up to `n·m` per query instead. On a 1000 × 1000 grid with 10^5 queries, that is 10^11 steps against about 1.1 · 10^6.

The next section shows why the signs are `-`, `-` and `+`.

**C++:**

- Write `vector<vector<long long>> P(n + 1, vector<long long>(m + 1, 0));` and index from 1. Row 0 and column 0 stay 0, so no query needs an `if` at the edges.
- A difference grid needs `(n + 2) × (m + 2)`, so that `r2 + 1` and `c2 + 1` fit.
- A vector of vectors is many small blocks of memory. On a big grid, **1 flat array** `vector<long long> g((n + 2) * (m + 2))` with index `i * (m + 2) + j` is 1 block and is faster to walk. Compute the size in `size_t` when `n · m` is large.
- 2001 × 2001 cells of `long long` is about 32 MB. Do not keep 3 such grids when 1 is enough.

**Java:**

- Write `long[][] P = new long[n + 1][m + 1];`. Java fills it with 0.
- Watch memory on big grids. Every row of a 2D array is its own object. An `int[][]` uses half the bytes of a `long[][]`, but an `int` overflows on big sums. If memory is tight, keep only the input in `int[][]`, never the sums.
- A flat `long[]` of size `(n + 2) * (m + 2)` avoids the row objects. Check that the size fits in an `int`.
- Read with `BufferedReader` and `StringTokenizer`, and print through a `StringBuilder`.

> **Note:** Write the query in the same order every time: the big cell, minus above, minus left, plus the corner. A fixed habit stops the missing-corner bug.

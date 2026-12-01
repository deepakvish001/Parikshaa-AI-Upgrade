**C++:**

- `swap(a[i][j], a[j][i])` swaps 2 cells. In the transpose keep `j > i`, or every pair swaps back.
- `reverse(row.begin(), row.end())` reverses one row. `reverse(a.begin(), a.end())` on a `vector<vector<int>>` reverses the row order. It swaps whole rows, and swapping 2 vectors is O(1): only their inner pointers move.
- `vector<vector<int>> a(n, vector<int>(m))` makes an n × m grid; `a == b` compares two grids.

**Java:**

- `int[][]` is an array of row references. Swapping 2 rows is cheap: you swap 2 references, `int[] t = a[l]; a[l] = a[r]; a[r] = t;`. No number is copied.
- `a.clone()` copies only the row references, so both grids share their rows. Copy each row: `b[i] = a[i].clone()`.
- Compare grids with `Arrays.deepEquals(a, b)`. `a.equals(b)` and `Arrays.equals(a, b)` only compare references.
- Watch the off-by-one in boundary loops: `i <= bottom` is inclusive, and the loop going up is `i >= top`.

> **Note:** The row count is `a.length` in Java and `a.size()` in C++; the column count is `a[0].length` or `a[0].size()`. Mixing them up fails only on grids that are not square, so always test one.

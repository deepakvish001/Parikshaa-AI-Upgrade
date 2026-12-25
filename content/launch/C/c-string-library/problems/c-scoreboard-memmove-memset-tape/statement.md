A farm fair shows `n` scores on a board, in an `int` array with positions `0` to `n - 1`. The board never grows. **Write these three functions.**

- `void insert_cells(int *score, int n, int p, int k, int v)`: the scores from position `p` move `k` places to the right, and the `k` freed places get the value `v`. Scores pushed past the end are lost.
- `void delete_cells(int *score, int n, int p, int k, int v)`: the `k` scores from position `p` are removed, the later ones move left, and the places freed at the end get `v`.
- `void copy_cells(int *score, int from, int to, int len)`: the `len` scores that start at `from` are copied to start at `to`. The result is as if they were all read first and then written; the two blocks may overlap.

In the first two, `k` can be larger than `n - p`: then every place from `p` on gets `v`. `main` is written for you and reports `overflow` if you write outside the board.

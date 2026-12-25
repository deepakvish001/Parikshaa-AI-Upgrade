A farmer has `m` fields. Each field has its own list of sack weights, and the lists have very different lengths.

**Write the functions of `struct Farm { struct Row *rows; int m; }`,** where `struct Row { int *a; int n; int cap; long long sum; }`.

- `void farm_make(struct Farm *f, int m)` makes `m` empty rows.
- `void farm_push(struct Farm *f, int r, int w)` adds weight `w` to row `r`.
- `int farm_pop(struct Farm *f, int r)` removes and returns the last weight of row `r`, or -1 if the row is empty.
- `void farm_clear(struct Farm *f, int r)` empties row `r`.
- `void farm_free(struct Farm *f)` frees everything.

Keep `n` and `sum` right for every row. **An empty row must hold no block** (also after `farm_pop`). Use `xmalloc`, `xcalloc`, `xrealloc`, `xfree`. The row table is one block; `main` subtracts it and prints the number of blocks your rows hold. A row therefore uses at most one block.

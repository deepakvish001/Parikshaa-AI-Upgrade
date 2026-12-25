A cricket coach keeps the batting order as a list of jersey numbers in memory. Players are put in and taken out, so the list must grow and give memory back.

**Write the functions of `struct Order { int *a; int n; int cap; }`.** Positions start at 0.

- `int order_insert(struct Order *o, int pos, int v)` puts `v` at `pos`; later numbers move one step back. It returns 0 and changes nothing if `pos < 0` or `pos > n`, else 1. If the block is full (`n == cap`) before inserting, the capacity becomes 2 when it was 0, else twice as much.
- `int order_remove(struct Order *o, int pos)` removes the number at `pos`; later numbers move up. It returns 0 if there is no such position, else 1. After removing: if `n` is 0, free the block and set `cap` to 0. Else if `n <= cap / 4`, halve `cap`.
- `void order_free(struct Order *o)` frees everything.

Get and return memory only through `xmalloc`, `xcalloc`, `xrealloc` and `xfree`. They count the blocks you hold, and `main` prints that count. Never ask `xrealloc` for size 0.

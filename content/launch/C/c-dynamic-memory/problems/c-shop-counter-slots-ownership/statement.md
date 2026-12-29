Write four functions for parcel places `1` to `m`.

Each is an `int *` in the array `slot`: `NULL` when empty, else a block holding the parcel's price. **The place owns its block**: when the parcel leaves, return it exactly once.

- `void put_parcel(int **slot, int s, int price)`: a new parcel goes to place `s`; one already there is thrown away.
- `void remove_parcel(int **slot, int s)`: place `s` becomes empty (or stays so).
- `void move_parcel(int **slot, int a, int b)`: the parcel of `a` moves to `b`, and `a` becomes empty. One already at `b` is thrown away. If `a` is empty or `a == b`, nothing changes.
- `void close_counter(int **slot, int m)`: every place becomes empty.

Use `take(bytes)` and `give_back(p)` (like `malloc` and `free`). They count blocks held and returned twice.

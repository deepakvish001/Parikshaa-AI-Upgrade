A shop counter has `m` places, numbered `1` to `m`. Each place is an `int *` in the array `slot`: `NULL` when empty, else it points to a block that holds the price of the parcel there. **The place owns its block**: when the parcel leaves, the block is returned exactly once.

**Write these four functions.**

- `void put_parcel(int **slot, int s, int price)`: a new parcel goes to place `s`. A parcel already there is thrown away.
- `void remove_parcel(int **slot, int s)`: place `s` becomes empty. An empty place stays empty.
- `void move_parcel(int **slot, int a, int b)`: the parcel of `a` moves to `b`, and `a` becomes empty. A parcel already at `b` is thrown away. If `a` is empty or `a == b`, nothing changes.
- `void close_counter(int **slot, int m)`: every place becomes empty.

Use `take(bytes)` and `give_back(p)`, which work like `malloc` and `free`. They count blocks held and blocks returned twice.

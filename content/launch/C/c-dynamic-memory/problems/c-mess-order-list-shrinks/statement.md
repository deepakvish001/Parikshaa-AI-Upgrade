The mess keeps the day's orders in a list that grows and also becomes smaller. The type is `typedef struct { int *data; int size; int cap; } List;` and an empty one is `{NULL, 0, 0}`.

**Write these four functions.**

- `void list_push(List *a, int x)`: add `x` at the end. When full, the new `cap` is `1` if `cap` is `0`, else twice the old one.
- `int list_pop(List *a)`: remove the last order and return it, or return `-1` if the list is empty. After removing, if `cap > 1` and `size <= cap / 4`, make `cap` half (`cap / 2`).
- `int list_get(const List *a, int i)`: the order at position `i`, counted from `0`, or `-1` if there is none.
- `void list_free(List *a)`: return the block and make the list empty again.

Use `resize(p, bytes)` (like `realloc`, `bytes` above `0`) and `give_back(p)` (like `free`). They count the blocks you hold.

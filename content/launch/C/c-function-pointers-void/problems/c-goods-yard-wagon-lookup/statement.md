Sort `n` wagons, then find where the wagons with a given `priority` and `due` stand.

Wagon number `i` is the `i`-th of the input; `priority` and `due` are any `int`. The order is **higher priority first**, then **smaller due first**, then smaller wagon number first. A wagon is `struct Wagon { int priority, due, id; }`.

**Write three functions.**
- `int cmpWagon(const void *a, const void *b)`: the order of the list, for `qsort`.
- `int cmpKey(const void *key, const void *item)`: compares only priority and due, in the same order; `0` means the same pair. It works with `bsearch` too.
- `void findRange(const struct Wagon *list, size_t n, const struct Wagon *key, size_t *first, size_t *count)`: in the sorted list, sets `*count` to the number of wagons with the key's pair `p`, `d` and `*first` to the position (from 0) of the first of them. If there are none, `*count` is `0`.

`main` sorts, prints the wagon numbers and asks the questions.

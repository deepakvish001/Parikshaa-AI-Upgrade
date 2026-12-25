A railway goods yard has `n` wagons. Wagon number `i` (in the order of the input) has a `priority` and a `due` value, both any `int`. The yard lists them by **higher priority first**, then **smaller due first**, then smaller wagon number first. After that, clerks ask: where in this list are the wagons with priority `p` and due `d`, and how many are there?

**Write three functions.** A wagon is `struct Wagon { int priority, due, id; }`.
- `int cmpWagon(const void *a, const void *b)`: the order of the list, for `qsort`.
- `int cmpKey(const void *key, const void *item)`: compares only priority and due, in the same order; `0` means the same pair. It works with `bsearch` too.
- `void findRange(const struct Wagon *list, size_t n, const struct Wagon *key, size_t *first, size_t *count)`: in the sorted list, sets `*count` to the number of wagons with the key's pair and `*first` to the position (from 0) of the first of them. If there are none, `*count` is `0`.

`main` sorts, prints the wagon numbers and asks the questions.

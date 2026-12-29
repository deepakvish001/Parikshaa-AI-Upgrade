Write three functions on `Book`, each copying **exactly as much as its job needs**.

`Book` is written: public members `int pages` and `int torn`, and a static counter `Book::copies` that rises every time a `Book` is copied.

- `void repair(..., int k)`: mend up to `k` torn pages of the real book. `torn` drops by `k`, but not below 0.
- `int trial(..., int k)`: find how many torn pages would remain after mending `k`, **without changing the real book**. Work on your own copy, so make exactly one copy.
- `bool worse(...)`: say whether the first book has more torn pages than the second. Change nothing and make no copy.

Choose the parameter types; those in the starter are placeholders. The program calls `repair(book, k)`, `trial(book, k)` and `worse(a, b)` and prints the answer and `Book::copies` after each.

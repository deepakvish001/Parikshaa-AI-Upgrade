The class `Book` is written for you. It has the public members `int pages` and `int torn`, and a static counter `Book::copies` that rises every time a `Book` is copied.

**Write three functions.** Each has to copy exactly as much as its job needs.

- `void repair(..., int k)`: mend up to `k` torn pages of the real book. `torn` drops by `k`, but not below 0.
- `int trial(..., int k)`: find how many torn pages would remain after mending `k` of them, **without changing the real book**. It must work on its own copy of the book, so it makes exactly one copy.
- `bool worse(...)`: given two books, say whether the first has more torn pages than the second. It changes nothing and makes no copy.

Choose the parameter types yourself; the ones in the starter are only placeholders. The program calls `repair(book, k)`, `trial(book, k)` and `worse(a, b)`, and after each request prints the answer and `Book::copies`.

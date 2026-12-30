**Write a function `page(rows, size, cursor)` that returns one page of a mandi's rate list, so that a reader never sees a row twice and never misses one that was there all the time, although other rows come and go between two pages.**

- `rows` is the table as it stands now: a list of pairs `(id, price)`, in no special order. No two rows have the same `id`, the price of a row never changes, and the `id` of a deleted row is never used again.
- `size` is the largest number of rows on a page.
- `cursor` is `None` for the first page. For a later page it is the cursor you returned with the page before.

**Order of the list:** the higher price first. Among equal prices, the smaller `id` first.

**The page:** the first page starts at the top of the list. A later page starts just after the place, in this order, of the last row on the page before. That row may have been deleted since; its place still counts. A row added above that place is not shown to this reader, and a row added below it is.

Return a pair `(ids, next_cursor)`:

- `ids` is the list of the ids on the page, in order. It has `size` ids, or fewer only when no more rows are left; it can be empty.
- `next_cursor` is `None` when no row of `rows` comes after this page. Otherwise it is a string of at most 40 characters, and you choose what is in it.

The function must remember nothing between two calls: many readers use it at the same time.

**In Java, C++ and JavaScript.**

- Java: `page` is a static method of `Rates`. `rows` is a `List<Row>` with `row.id()` and `row.price()`; return a `Page`.
- C++: `rows` is a `vector<Row>` with `row.id` and `row.price`; return a `Page`, `{ids, next_cursor}`.
- JavaScript: `rows` is an array of pairs `[id, price]`; return an array `[ids, nextCursor]`.
- For `None`, the cursor is `null` in Java and JavaScript, and `nullopt` in C++.

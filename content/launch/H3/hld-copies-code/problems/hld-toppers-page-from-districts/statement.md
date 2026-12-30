**Write a class `Toppers` that shows the best marks of a state exam page by page, while moving as few rows as possible from the district servers.**

Each district is a shard with its own rows, already sorted by marks, highest first. The program makes one `Toppers(shards)` with the list of all shards, and then calls `more(k)` for each page.

The only thing you can do with a shard is `shard.next()`. It returns the shard's next row, a pair `(name, marks)`, or `None` when the shard has no rows left. Each row it returns counts as **1 row moved**; a `None` counts nothing. A shard never gives the same row again.

`more(k)` returns the next `k` rows of the whole state as a list of `(name, marks)`, best first. It goes on where the last page ended. When fewer than `k` rows are left, return those; when none is left, return an empty list.

The order of the state list:

- Higher marks come first.
- With equal marks, the row of the shard that is earlier in `shards` comes first.
- Rows with equal marks in the same shard keep the shard's order.

**Rows moved.** After each page the program prints how many rows have moved so far. This must be the smallest number that makes all pages so far certain. A row you have not seen may have any marks its shard's order allows; do not count on a highest possible mark. So never call `next()` for a row before you need it, not even at the end of a page.

**In Java, C++ and JavaScript.**

- Java and C++: a row is a `Row` with `name` and `marks`. When the shard has no rows left, `next` returns `null` (Java) or `nullopt` (C++).
- JavaScript: a row is an array `[name, marks]`. When the shard has no rows left, `next` returns `null`.

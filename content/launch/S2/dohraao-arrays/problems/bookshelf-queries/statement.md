The library of a college in Mysuru has `s` **return shelves**, numbered from 1 to `s`. Each book has a **barcode**, a whole number up to `10^12`. When a student returns a book, the book goes at the **end** of a shelf. When Mr. Gowda, the librarian, clears a shelf, he always takes the book at the end, the one put there **last**.

You get `q` queries, one after another. Each query is one of three:

- `add i x`: book `x` is put at the end of shelf `i`. Nothing is printed.
- `take i`: the last book of shelf `i` is taken away. **Print its barcode.** If shelf `i` has no books, print `EMPTY` instead, and nothing changes.
- `count i`: **print how many books** shelf `i` has now.

**Answer every `take` and `count` query in order, one answer per line.**

At the start every shelf is empty. A shelf can stay empty all the time, and the same barcode can appear on different shelves.

The starter code gives only the skeleton. You write the reading, the solving and the printing.

Write the class `ReadingList`, a list of page counts that knows how many times it has been copied from the original.

- `ReadingList()` is an empty original.
- `void add(int pages)` adds a book to the list.
- `void show() const` prints `<gen> <books> <total>`: the generation, the number of books and the sum of their pages. An original has generation `0`.
- Copying a list prints `photocopy`. The copy holds the same books, and its generation is one more than that of the list it was copied from.

The program calls three functions: one takes the list by value, one by reference, one by const reference.

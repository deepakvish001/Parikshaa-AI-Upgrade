A college has two libraries, each with its own issue desk. Both start with the same stock, but **each desk keeps its own records**. There are `b` books (numbered from 1) with some copies each, and `m` members (numbered from 1). A member may hold at most `3` books, and never two copies of the same book.

**Write the class `Desk`** (add your own classes for a book and a member if you like):

- `Desk(const vector<int>& copies, int members)`: `copies[i]` is the number of copies of book `i + 1`.
- `int issue(int member, int book)`: returns `0` and gives one copy, or refuses with the first reason that applies: `1` the member already holds this book, `2` the member holds `3` books, `3` no copy is left.
- `bool giveBack(int member, int book)`: takes the copy back; `false` if this member does not hold it.
- `int available(int book) const` and `int held(int member) const`.

A refused request changes nothing. The program around the class is written for you.

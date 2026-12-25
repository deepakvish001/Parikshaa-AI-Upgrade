A library lends every book for `limit` days. `days[i]` says for how many days book `i` has been out (books are numbered from 1). A book is **overdue** when it has been out for **more than** `limit` days, and its fine is `rate` rupees for every extra day.

**Write the function `overdue(days, limit, rate)`** that returns two 1-D integer arrays `(books, fines)`:

- `books`: the numbers of the overdue books, in increasing order;
- `fines`: one value for **every** book, its fine, or `0` if it is not overdue.

`days` has dtype `int64` and must not be changed.

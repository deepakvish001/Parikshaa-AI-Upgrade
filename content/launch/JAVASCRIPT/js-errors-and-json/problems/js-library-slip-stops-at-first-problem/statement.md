**Write two functions** for a library's book slip.

- `checkSlip(books, limit)` **throws** `new Error("empty slip")` if the array `books` is empty, and `new Error("too many books")` if it holds more than `limit` entries. Otherwise it returns nothing.
- `lendSlip(shelf, books, limit)` first checks the slip with `checkSlip`, then calls `shelf.lend(book)` for the books in slip order. `shelf.lend` **throws an `Error`** when it cannot give a book. Stop at the first error. Return `"lent K"` if every book was given, else `"stopped after K: MESSAGE"`, where `K` is the number of books given from this slip and `MESSAGE` is the message of the error.

Books given before the error stay with the student. The shelf is written for you. A request of kind `1` calls only `checkSlip`; a request of kind `2` calls `lendSlip`.

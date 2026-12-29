Compare two lists of book copies and mark each book as matching or not.

**Write the function `stock_check(register, shelf)`.** `register` says how many copies should exist, `shelf` how many were counted. Both frames have the columns `book_id`, `copies`, and no `book_id` repeats inside one frame. A list may say `0` copies.

**Return a DataFrame** with the columns `book_id`, `status`, `register`, `shelf`, one row for every `book_id` that is on **either** list, sorted by `book_id` from small to large. `register` and `shelf` are the copies on each list, `0` when the book is not on that list, both integer columns. `status` is:
- `MISSING` if the book is only in the register,
- `EXTRA` if it is only on the shelf list,
- `OK` if it is on both with the same copies,
- `DIFF` if it is on both with different copies.

The program prints the number of rows, then each row as `book_id status register shelf`.

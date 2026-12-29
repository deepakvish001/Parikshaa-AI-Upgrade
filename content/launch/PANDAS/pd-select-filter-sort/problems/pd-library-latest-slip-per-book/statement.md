Keep only the newest fine slip for each member and book.

**Write `latest_slips(slips)`.** `slips` has the columns `slip` (1, 2, 3, ... in the order written), `member`, `book` and `fine`.

For one member and one book, only the **newest** slip is true. The same member can have other books, and the same book can pass through other members.

**Return one row for every different pair** of `member` and `book`: the newest slip of that pair. Keep the rows in slip order.

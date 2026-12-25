A library clerk writes a slip each time a member's fine on a book changes. The table `slips` has the columns `slip` (1, 2, 3, ... in the order written), `member`, `book` and `fine`.

For one member and one book, only the **newest** slip is true. The same member can have other books, and the same book can pass through other members.

**Write `latest_slips(slips)`.** Return one row for every different pair of `member` and `book`: the newest slip of that pair. Keep the rows in slip order.

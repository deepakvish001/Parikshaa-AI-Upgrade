There are `n` books, each with a code from `0` to `2^m - 1`; codes may repeat. For `k` days exactly one book is borrowed each day, and **the same book is never borrowed on two days in a row**. Two books with equal codes are still different books. The **stamp** is the XOR of the codes of all `k` borrowed books, counting a book every time it was borrowed. (XOR compares bits: a result bit is `1` when the two bits differ, so `5 XOR 3 = 6`.)

**For every stamp `x` from `0` to `2^m - 1`, find how many borrowing lists give it, modulo 998244353.** A borrowing list is the sequence of books of day `1` to day `k`.

Write the function `stampCounts(m, k, code)` (in Python and C: `stamp_counts`) that returns these `2^m` counts.

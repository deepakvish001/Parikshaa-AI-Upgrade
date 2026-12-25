A library has `n` books. Each book carries a shelf code, an integer from `0` to `2^m - 1`. Different books may carry the same code.

Meera takes up a challenge of `k` days. Each day she borrows exactly one book and returns it the next morning. **She never borrows the same book on two days in a row.** Two different books with equal codes are still different books.

At the end she gets a **stamp**: the XOR of the codes of all `k` borrowed books, counting a book every time it was borrowed. XOR compares two numbers bit by bit in binary: a bit of the result is `1` exactly when the two bits differ. For example `5 XOR 3 = 6`.

**For every stamp `x` from `0` to `2^m - 1`, find how many borrowing lists give that stamp, modulo 998244353.** A borrowing list is the sequence of books of day `1` to day `k`.

Write the function `stampCounts(m, k, code)` (in Python and C: `stamp_counts`) that returns these `2^m` counts.

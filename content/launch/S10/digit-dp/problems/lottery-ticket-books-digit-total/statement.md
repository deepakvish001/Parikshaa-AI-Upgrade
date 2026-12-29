Count the starting numbers `s` from `1` to `n` whose block of `k` numbers has a digit total divisible by `m`.

- Lottery tickets are numbered `1, 2, 3, ...`. A book starting at `s` holds the `k` tickets `s, s+1, ..., s+k-1`.
- The **total** of a book is the sum of all digits of all its tickets.
- A book is **lucky** if its total is divisible by `m`.

**Count the starts `s` from `1` to `n` whose book is lucky.** Books may overlap, and the last tickets of a book may be larger than `n`.

Write the function `luckyBooks(n, k, m)` (in Python and C: `lucky_books`) that returns the count.

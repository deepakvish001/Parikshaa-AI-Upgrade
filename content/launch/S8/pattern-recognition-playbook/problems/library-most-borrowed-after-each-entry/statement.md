**After each of `q` entries, find the book with the most copies out right now.** If several books are level, take the **smallest number**. If no copy of any book is out, the answer is `0`.

Every entry is about a book with number `x`:

- `+ x`: one copy of book `x` is borrowed.
- `- x`: one copy of book `x` is returned. At least one copy of it is out at that moment.

Write the function `topBooks(entries)` (in Python and C: `top_books`) that returns the `q` numbers in order.

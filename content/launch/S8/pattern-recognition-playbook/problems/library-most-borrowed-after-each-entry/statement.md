A library desk records `q` entries, one after another. Every entry is about a book with number `x`:

- `+ x`: one copy of book `x` is borrowed.
- `- x`: one copy of book `x` is returned. At least one copy of it is out at that moment.

A screen shows the book with the **most copies out right now**. If several books are level, it shows the **smallest number**. If no copy of any book is out, it shows `0`.

**Find what the screen shows after each entry.**

Write the function `topBooks(entries)` (in Python and C: `top_books`) that returns the `q` numbers in order.

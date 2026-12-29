Remove the fewest books so that the thickness never goes down from left to right.

There are `n` books in a row, and book `i` is `t[i]` millimetres thick. Reading left to right, **no book left on the shelf may be thinner than the one before it**. Equal thickness is fine. Books cannot be moved to another place; they can only be pulled off.

**Return the smallest number of books to pull off.**

Write the function `booksToPull(n, t)` (in Python and C: `books_to_pull`) that returns this number.

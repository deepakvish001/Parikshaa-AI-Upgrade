A university library has books with accession numbers `1` to `n`. At the start, all of them are on the shelves.

The exchange counter works on whole blocks of numbers. Events happen one by one:

- `1 l r`: every book with a number from `l` to `r` changes its place. A book that was on the shelf is now lent out, and a book that was lent out is now back on the shelf.
- `2 k`: a reader asks for the number of the `k`-th book that is on the shelf right now, counting from the smallest accession number.

**For every event of type `2`, find that accession number, or `-1` if fewer than `k` books are on the shelf.**

Write the function `kthOnShelf(n, events)` (in Python and C: `kth_on_shelf`) that returns the answers in order. Note that `n` can be as large as `10^9`.

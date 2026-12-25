A sack at the post office holds `n` letters. Letter `i` is for village `v[i]`. The sorter pours them out in a **random order**: all orders of the `n` letters are equally likely.

He handles the letters one by one. For the first letter he walks to the shelf of its village. Later he walks again only when a letter is for a **different village than the letter just before it**.

The **expected value** of a number is its average over all possible orders.

**Find the expected number of walks, as a fraction `p q` in lowest terms.**

Write the function `shelfTrips(n, v)` (in Python and C: `shelf_trips`) that returns `p` and `q`.

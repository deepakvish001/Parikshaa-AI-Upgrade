There are `n` letters, letter `i` for village `v[i]`. They are poured out in a **random order**: all orders of the `n` letters are equally likely. You handle them one by one. You walk to a shelf for the first letter, and again only when a letter is for a **different village than the letter just before it**.

**Find the expected number of walks, as a fraction `p q` in lowest terms.** The **expected value** is the average over all possible orders.

Write the function `shelfTrips(n, v)` (in Python and C: `shelf_trips`) that returns `p` and `q`.

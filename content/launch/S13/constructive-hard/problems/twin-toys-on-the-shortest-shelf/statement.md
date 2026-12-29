**Find the smallest possible shelf length `L` and a way to place all the toys on a shelf of that length.** If there are several ways, print any one of them.

- There are `n` pairs of twin toys. Both toys of pair `i` carry the number `i`.
- The shelf has places `1, 2, 3, ...`, at most one toy on a place.
- The two toys of pair `i` must stand exactly `g[i]` places apart: if one stands on place `a`, the other stands on place `a + g[i]`.
- The numbers `g[1], ..., g[n]` are the numbers `1` to `n` in some order.
- All toys must stand on the places `1` to `L`. Some places may stay empty.

Write the function `twinShelf(n, g)` (in Python and C: `twin_shelf`) that returns the shelf.

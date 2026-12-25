A toy museum in Channarayapatna shows `n` pairs of twin toys. The twins of pair `i` look the same, and both carry the number `i`.

The toys stand on one long shelf with places `1, 2, 3, ...`, at most one toy on a place. The two toys of pair `i` must stand exactly `g[i]` places apart: if one stands on place `a`, the other stands on place `a + g[i]`. The numbers `g[1], ..., g[n]` are the numbers `1` to `n` in some order.

The shelf has to be cut to a length `L`, and all toys must stand on the places `1` to `L`. Some places may stay empty.

**Find the smallest possible length `L` and a way to place all the toys on a shelf of that length.** If there are several ways, print any one of them.

Write the function `twinShelf(n, g)` (in Python and C: `twin_shelf`) that returns the shelf.

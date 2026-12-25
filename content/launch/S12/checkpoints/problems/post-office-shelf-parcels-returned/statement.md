A village post office keeps parcels on one shelf that holds at most `c` parcels. Its day has `n` hours, and hour `i` has a number `a[i]`:

- If `a[i] ≥ 0`, a van brings `a[i]` parcels. They go on the shelf while there is room. **Every parcel that does not fit is returned.**
- If `a[i] < 0`, the postman takes away `-a[i]` parcels, or all of them if the shelf has fewer.

You get `q` requests, in order:

- `1 i v`: from now on `a[i]` is `v`.
- `2 l r x`: imagine that the shelf has `x` parcels just before hour `l`, and hours `l, l+1, ..., r` happen. **Report the parcels on the shelf at the end, and the number of parcels returned.**

A request of type `2` does not change anything.

Write the function `shelfReport(n, c, a, requests)` (in Python and C: `shelf_report`) that answers the requests of type `2`.

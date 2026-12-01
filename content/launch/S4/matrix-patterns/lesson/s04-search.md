Now every row is sorted left to right, and every column is sorted top to bottom. Find a value x.

A binary search on each row costs O(n log m). There is a neater way. Stand at the **top-right corner**, and call the number there `v`:

- `v == x`: found.
- `v > x`: everything below `v` in its column is bigger still. Drop the column: `c--`.
- `v < x`: everything left of `v` in its row is smaller still. Drop the row: `r++`.

**Why is this safe?** Look at the part of the grid not thrown away yet: rows `r` to `n - 1`, columns `0` to `c`. In that part, the corner `v` is the biggest in its row and the smallest in its column. So one compare clears a whole row or column, and x cannot hide in it. There are only n + m rows and columns to drop, so the cost is O(n + m).

The top-left corner does not work: both its neighbours are bigger, so "too small" does not say which way to go. The bottom-left corner works, with the moves swapped.

Farhan's saree shop in Surat has a price chart: 4 fabrics (rows), 5 lengths (columns), prices growing along both. **Worked example 3** finds 420 after looking at 5 cells. It reports that 455 is not there after 7 cells.

The same walk can **count**. From the bottom-left: if the price fits the budget, it and every cell above it fit, so add `r + 1` and move right; if not, move up. For a budget of 400, the count is 10.

> **Note:** If the grid is sorted as one long list (each row starts after the last one ends), use one binary search on an index `k`, with `r = k / m` and `c = k % m`.

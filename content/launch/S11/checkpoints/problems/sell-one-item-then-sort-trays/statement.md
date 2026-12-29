Find which one item to sell so that the number of trays can be as large as possible.

- `n` items stand in a row with prices `price[1..n]`. **Exactly one** is sold; the others close the gap and keep their order.
- The row of `n - 1` items is then cut into **trays**: blocks of neighbouring items, each item in exactly one tray.
- Every tray is sorted by itself, cheapest first. Items never move between trays.
- After this, **the whole row must be in order**: no item may cost more than the item to its right.

If several items give the same number, take the leftmost.

Write the function `bestSale(n, price)` (in Python and C: `best_sale`). **Return the number of trays and the position (from 1, in the original row) of the item to sell.**

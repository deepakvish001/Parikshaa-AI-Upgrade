A pawnbroker has `n` items in a row, with prices `price[1..n]`. He sells **exactly one** item. The others close the gap and keep their order.

Then he cuts the row of `n - 1` items into **trays**: blocks of neighbouring items, each item in exactly one tray. He sorts every tray by itself, cheapest first. Items never move from one tray to another. After this, **the whole row must be in order**: no item may cost more than the item to its right.

**Which item should he sell so that the number of trays can be as large as possible?** Report that number of trays and the position (from 1, in the original row) of the item to sell. If several items give the same number, report the leftmost of them.

Write the function `bestSale(n, price)` (in Python and C: `best_sale`) that returns the number of trays and the position.

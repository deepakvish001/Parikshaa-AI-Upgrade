Group orders with exactly the same final items and quantities. There are `n` orders, `1` to `n`. An order has some lines, each `item qty`: a positive `qty` adds that many pieces, a negative `qty` removes them. The same item may appear on many lines.

The **final quantity** of an item is the sum of its lines. If that sum is `0` or less, the item is **not** in the carton. An order with no item left needs no carton.

Two orders need the **same carton** when they have the same items with the same final quantities. The order of the lines does not matter.

**Find three numbers: how many different cartons are needed, how many orders share the most popular carton, and the smallest order number among the orders of that carton.** If several cartons are equally popular, take the one whose first order has the smallest number.

Write the function `packingSummary(orders)` (in Python and C: `packing_summary`).

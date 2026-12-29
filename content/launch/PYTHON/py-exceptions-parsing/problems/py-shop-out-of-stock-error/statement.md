Sell from a shop's stock, raising your own error when there is not enough.

**Write the class `OutOfStock`, an exception, and the function `sell(stock, item, qty)`.** `stock` is a dictionary of item to quantity.

- `OutOfStock(item, wanted, left)` has the attributes `item`, `wanted` and `left`, and `str(error)` is exactly `item: wanted W, left L`.
- `sell` takes `qty` out of the stock and returns what is left of that item.
- If the shop has less than `qty` (an unknown item has 0), `sell` raises `OutOfStock` and changes nothing.

The program around them prints a line for each order. It keeps every error, and after all orders it prints each of them again with its shortfall `wanted - left`.

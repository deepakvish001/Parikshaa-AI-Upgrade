Work out each item's stock at the end of the day.

Three tables have the columns `item` and `qty`: `stock` (pieces in the morning), `delivery` (pieces that came in) and `sold` (pieces sold). An item appears at most once in one table. `delivery` can bring **new items** that were not in `stock`. `delivery` and `sold` can be empty.

**Write `day_end(stock, delivery, sold)`.** **Return a DataFrame** whose index is the item name, with the integer columns `before`, `in`, `sold` and `after = before + in - sold`. A table that does not list an item counts as `0`.

**Order of the rows:** first all items of `stock` in its order, then the new items in the order of `delivery`. Every sold item is in `stock` or `delivery`, and never more is sold than there is.

The program prints the number of rows, then `item before in sold after` for each.

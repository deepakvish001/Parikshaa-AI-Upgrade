A kirana shop has the bill of one customer as a table `df` with the columns `item`, `qty` (a whole number) and `price` (rupees for one piece). The printer needs exact lines.

**Write `bill(df)`** that returns a list of strings:
1. first the header `item,qty,price,amount`,
2. then one line for every row in the table's order: the item, the quantity as a whole number, the price and the amount (`qty × price`), both with **exactly two decimals**,
3. last the line `TOTAL,Q,,A`, where `Q` is the sum of the quantities and `A` the sum of the amounts with two decimals. The place for the price stays empty.

No spaces around the commas. A quantity can be `0`; its line is still printed.

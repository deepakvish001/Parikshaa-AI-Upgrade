A shopkeeper types each item into the billing computer as it comes to the counter. A line has a name and a quantity. A positive quantity means pieces bought, and a negative one means pieces given back.

The shopkeeper is careless with capital letters: `Soap`, `soap` and `SOAP` are **the same item**.

**Make the clean bill: one line per item with its total quantity, written in small letters. Keep only items whose total is above zero.** Items stay in the order in which they were **first typed**.

Write the function `cleanBill(n, names, qty)` (in Python and C: `clean_bill`) that returns these items and totals.

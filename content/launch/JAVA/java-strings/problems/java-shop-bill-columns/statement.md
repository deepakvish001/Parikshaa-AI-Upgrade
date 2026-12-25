A shop has two counters, `A` and `B`, and each prints its own bill with straight columns.

**Write the class `Bill`.** `add(item, qty, paise)` records `qty` pieces at `paise` paise each and returns the row. `total()` returns the total line of this bill.

A row is four parts, each followed by `|`:

- the row number of this bill, from 1, `3` wide with leading zeros;
- the item, `8` wide, at the left, cut after `8` letters;
- `qty`, `4` wide, at the right;
- the amount in rupees with `2` decimals, `9` wide, at the right.

The total line is `TOTAL`, then the sum in rupees with `2` decimals, `21` wide at the right, then `|`. A number too long for its width is printed in full.

The program around the class is written for you. It prints every row, then the totals of `A` and `B`, and shows every space as `.`. The decimal mark must be a point on every computer, so pass `Locale.ROOT`.

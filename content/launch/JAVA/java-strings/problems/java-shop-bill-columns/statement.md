**Write the class `Bill`**, which formats a shop bill. `add(item, qty, paise)` records `qty` pieces at `paise` paise each and returns the row. `total()` returns this bill's total line.

A row has four parts, each followed by `|`:

- row number of this bill, from 1, `3` wide, leading zeros;
- item, `8` wide, left, cut after `8` letters;
- `qty`, `4` wide, right;
- amount in rupees, `2` decimals, `9` wide, right.

Total line: `TOTAL`, then the sum in rupees with `2` decimals, `21` wide at the right, then `|`. A number too long for its width is printed in full.

The given program prints every row of counters `A` and `B`, then both totals, with spaces shown as `.`. Pass `Locale.ROOT` so the decimal mark is always a point.

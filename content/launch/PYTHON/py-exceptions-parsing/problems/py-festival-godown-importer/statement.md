During a festival, volunteers send stock changes to the godown in **sections**. A section is either `csv`, with rows like `diya,40`, or `kv`, with rows like `item=diya;qty=-5`. A negative quantity takes goods out. If any row of a section is wrong, **the whole section is refused** and the stock stays as it was.

**Write the class `RowError(Exception)` with the attributes `line` and `reason`, and the function `load_section(kind, rows, stock, tally)`.** `rows` is a list of pairs `(line_number, text)`, and `stock` is a dict from item to quantity. Check the rows from the first one. If all are fine, add them to `stock` and return the number of rows. At the first wrong row raise `RowError(line_number, reason)` and leave `stock` unchanged. The reasons, in the order they are checked:

- `csv` row: split at `,`. Not exactly 2 fields: `fields`. The fields are item and qty.
- `kv` row: split at `;`. A part without exactly one `=`: `pair`, caused by the `ValueError` (check all parts first). Then, if a key repeats or the keys are not exactly `item` and `qty`: `keys`.
- Empty item: `item`. `int()` does not accept qty: `qty`, caused by the `ValueError`.
- The item's quantity, counting the earlier rows of this section, would go below 0: `stock`.

Remove spaces around every field, key and value. Only `pair` and `qty` have a cause (`__cause__`); the others have none.

`tally` is a dict with the keys `ok`, `failed` and `rows`. **However the call ends**, add 1 to `ok` or `failed`, and add to `rows` the number of rows you looked at (the wrong one included).

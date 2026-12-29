Turn one row of a workshop's sheet into our record by following its mapping.

Forty workshops send sheets to one jewellery maker, all with different headings. The customer's staff keep one mapping file for each.

**Write `apply_mapping(mapping, row)`.** `mapping` is a list of rules, each a dict with `to` (our field), `from` (their column) and `steps`. `row` is a dict from their column to its text. For each rule take the cell and do the steps **in order**:

- `"trim"`: remove the spaces at both ends.
- `"upper"`: make all letters big.
- `{"swap": {...}}`: if the whole text is a key of this table, take its value; otherwise keep the text.
- `"grams"`: grams with at most 3 digits after the point, to whole milligrams.
- `"rupees"`: rupees with at most 2 digits after the point, perhaps with commas, to whole paise.

The field is `null` if the row has no such column, or if the text is empty before the first step or after any step. The other steps are then not done. `grams` and `rupees` always come last and get a good number or an empty text.

**Return a dict:**

- `record`: every `to` with its value;
- `missing`: the `from` columns not in the row, each once, in the order of the rules;
- `unused`: the row's columns that no rule names, in alphabetical order.

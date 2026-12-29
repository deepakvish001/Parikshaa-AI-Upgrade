Forty workshops send product sheets to one jewellery maker, and no two sheets have the same headings. The first engineer wrote forty `if`s. You keep one **mapping** for each workshop instead: a small file that the customer's own staff can read and change. Now write the one function that follows any such file.

**Write `apply_mapping(mapping, row)`.** `mapping` is a list of rules, each a dict with `to` (our field), `from` (their column) and `steps`. `row` is a dict from their column to a cell, which is text. For each rule take the cell and do the steps **in the order written**:

- `"trim"`: remove the spaces at both ends.
- `"upper"`: make all letters big.
- `{"swap": {...}}`: if the whole text is a key of this table, put its value there; otherwise leave the text as it is.
- `"grams"`: the text is grams with at most 3 digits after the point; make it whole milligrams.
- `"rupees"`: the text is rupees with at most 2 digits after the point, perhaps with commas; make it whole paise.

If the text is empty before the first step or after any step, the field is `null` and the other steps are not done. If the row has no such column, the field is `null` too.

Return a dict with:

- `record`: every `to` with its value.
- `missing`: the `from` columns that the row does not have, each once, in the order of the rules.
- `unused`: the row's columns that no rule names, in alphabetical order.

`grams` and `rupees` are always the last step, and they always get a good number or an empty text.

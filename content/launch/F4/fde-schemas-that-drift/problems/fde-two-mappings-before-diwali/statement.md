Run an old and a new mapping over the same rows and show **what would come out differently**.

A jewellery maker's staff edited their biggest workshop's mapping one week before Diwali. Nobody dares to switch it on.

**Write `compare_mappings(old, new, rows)`.** A mapping is a dict from our field to a rule. `run(mapping, row)` is given: it returns a dict from every field to its value, a text, a whole number or `null`. Rows are numbered from 1.

`null` and `""` are **no value**. Two results are the same when both are no value, or when they are equal. The text `"12"` and the number `12` are not equal; `0` is a value. Where a field in both mappings has different results, the row is:

- `lost`: only the old version gives a value;
- `gained`: only the new version does;
- `other`: both do, but not the same one.

**Return a dict:**

- `added` and `gone`: fields only in `new`, and only in `old`, in alphabetical order;
- `harmless`: fields in both whose rule was edited but whose results are the same in every row, in alphabetical order;
- `changed`: for every field with a different row a dict with `field`, the counts `lost`, `gained` and `other`, and an example: `row`, `before`, `after`.

The example is the first row that **lost** its value, or else the first that differs, with the values as `run` gave them. Sort `changed` by most `lost`, then most different rows, then field name.

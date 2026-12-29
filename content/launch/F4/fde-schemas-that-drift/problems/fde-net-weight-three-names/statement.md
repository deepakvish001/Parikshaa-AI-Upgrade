Load a sheet whose columns may have old names, the new name or both, and report where they disagree.

A jewellery maker renamed `Wt` to `Net Wt`, then to `Net Weight`. Its forty workshops change on different days, so old names are read until an agreed last day.

**Write `read_sheet(fields, day, rows)`.** `day` is the sheet's day. `rows` is a list of dicts from column to text or `null`. Each of `fields` is a dict:

- `field`: our name; `names`: the sheet's names for it, the **newest last**;
- `old_until`: the last day, `YYYY-MM-DD`, for the older names (that day included);
- `number`: `true` when the values are numbers.

A missing column, `null` and only spaces are **blank**. Read other cells without the spaces at their ends. For each row and field:

1. Up to `old_until` read all names, after it only the newest.
2. All read names blank: the value is `null`. If it is after `old_until` and an older name is filled, this is also **late**.
3. The filled ones agree: the value is the text under the newest filled name. Texts must be equal, numbers equal as numbers (`4.5` and `4.50` agree).
4. They do not agree: a **conflict**. The whole row is not loaded.

**Return a dict:**

- `rows`: for each loaded row a dict with `row` (its number, from 1) and every field;
- `conflicts` and `late`: lists of `[row, field]`, by row, then in the order of `fields`;
- `old_names`: older names filled in any row, on any day, in alphabetical order.

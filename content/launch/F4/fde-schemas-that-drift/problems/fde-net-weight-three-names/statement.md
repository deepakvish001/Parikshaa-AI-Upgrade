Two years ago the jewellery maker's sheet had the column `Wt`. Then it became `Net Wt`, and this month it is `Net Weight`. Forty workshops do not change on the same day: some send the old name, some the new one, and some send both to be safe. The maker has agreed a last day for the old names. Until then your loader must read all of them.

**Write `read_sheet(fields, day, rows)`.** `fields` is a list of dicts:

- `field`: our own name; `names`: the sheet's names for it, the **newest last**;
- `old_until`: the last day, `YYYY-MM-DD`, on which the older names are read (that day included);
- `number`: `true` when the values are numbers.

`day` is the day of the sheet. `rows` is a list of dicts from column to text or `null`. A missing column, `null` and nothing but spaces are **blank**; other cells are read without the spaces at their ends. For each row and field:

1. Up to `old_until`, all names are read. After it, only the newest name is read.
2. All read names blank: the value is `null`. If it is after `old_until` and an older name is filled, the row and field are also **late**.
3. Otherwise compare the filled ones. When they agree, the value is the text under the newest of the filled names. Texts agree when they are equal; numbers when they are equal as numbers, so `4.5` and `4.50` agree.
4. When they do not agree, the row and field are a **conflict**. Nobody knows which is right, so the whole row is not loaded.

Return a dict:

- `rows`: for each loaded row a dict with `row` (its number, from 1) and every field;
- `conflicts` and `late`: lists of `[row, field]`, by row and then in the order of `fields`;
- `old_names`: the older names that are filled in any row of the sheet, on any day, in alphabetical order. The maker calls these workshops.

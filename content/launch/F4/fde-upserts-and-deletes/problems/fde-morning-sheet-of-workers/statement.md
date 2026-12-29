**Write `apply_sheet(table, sheet)`**: bring the workers of the morning sheet into our table.

A staffing agency's two offices send one joint sheet. Shifts and payments point to a worker by **our** `id`. Yesterday's import gave a packer a new `id`, and all her shifts vanished.

- `table`: a list of dicts with `id`, `branch`, `code`, `name` and `phone`.
- `sheet`: a list of dicts with the same fields, without `id`.

Each office numbers its own workers, so a worker is known by **`branch` and `code` together**.

Go down the sheet from the top. Compare each row with the table as it is at that moment, because a worker can stand in the sheet twice:

- **not in the table**: append a row. Its `id` is the **largest `id` in the table plus 1** (`1` for an empty table);
- **there, but `name` or `phone` is different**: change them in that row and keep its `id`;
- **there, nothing different**: leave the row alone.

Change `table` itself. **Return a dict with three counts of sheet rows**: `added`, `changed` and `same`.

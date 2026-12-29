A staffing agency sends packers to warehouses. It has two offices, and every morning both send us one joint sheet of workers. Our app keeps them in a table, where shifts and payments point to a worker by **our** `id`. Yesterday's import gave a packer a new `id`, and all her shifts vanished from the screen.

**Write `apply_sheet(table, sheet)`.** Both are lists of dicts:

- a row of `table` has `id`, `branch`, `code`, `name` and `phone`;
- a row of `sheet` has the same fields without `id`.

Each office numbers its own workers, so a worker is known by **`branch` and `code` together**. Go down the sheet from the top, and compare every row with the table as it is at that moment:

- the worker is not in the table: append a row, whose `id` is the **largest `id` in the table plus 1** (`1` when the table is empty);
- the worker is there and `name` or `phone` is different: change them in that row, and keep its `id`;
- the worker is there and nothing is different: leave the row alone.

Change `table` itself. Return a dict with three counts of sheet rows: `added`, `changed` and `same`. The same worker can stand in the sheet twice.

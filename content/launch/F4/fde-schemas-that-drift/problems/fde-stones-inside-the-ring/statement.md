Until last week a workshop sent one flat row for each ring. Now it has new software and sends JSON: the box is an object inside the ring, and the stones are a list inside the ring, each stone perhaps with a list of its own. To make it worse, a ring with **one** stone holds that stone as an object, not as a list. The jewellery maker's reports read only tables.

**Write `to_tables(name, records)`.** `name` is the main table's name. Each record is an object with a text `id`. Return a dict from table name to a list of rows.

- Each record is one row of the main table. Its key `_id` is the record's `id`, and `_parent` is `null`.
- **An object inside an object** makes no table. Its fields become columns of the same row, joined with a point: `box` with `length` gives the column `box.length`, however deep.
- **A list** makes a child table, named after the table and the field: `rings.stones`, `rings.box.tags`, `rings.stones.papers`. Every item is one row. Its `_parent` is the `_id` of the row that it belongs to, and its `_id` is that `_parent`, a `/`, and the item's place in its list from 1: `R-17/2`. An item that is an object is treated like a record; a plain item (text, number, `true` or `false`) goes in the column `value`.
- **The same place, the same treatment.** A place is the table and the field name in it. If a place holds a list in **any** row, it is a table for all: an object or a plain value there counts as a list of one.
- `null`, a missing field and an object without fields are nothing at all: no column, no row. Items of a list are never `null`.

All rows of a table have the same columns: every column that some row of it has. Where a row has none, put `null`. Rows stand in the order of the records and, inside one, of the lists. A table without rows is left out.

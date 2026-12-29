Turn nested JSON records into flat tables: one main table, and a child table for every list.

A workshop now sends each ring as JSON, with a box object and a list of stones. A ring with **one** stone holds it as an object, not a list. The jewellery maker's reports read only tables.

**Write `to_tables(name, records)`.** `name` is the main table's name. Each record is an object with a text `id`.

- **A record** is one row of the main table: `_id` is its `id`, `_parent` is `null`.
- **An object inside an object** adds columns to the same row, joined with a point, however deep: `box` with `length` gives `box.length`.
- **A list** makes a child table, named after the table and the field: `rings.stones`, `rings.box.tags`, `rings.stones.papers`. Every item is one row. `_parent` is the `_id` of the row it belongs to; `_id` is that `_parent`, a `/` and the item's place from 1: `R-17/2`. An object is treated like a record. A plain item (text, number, `true` or `false`) goes in the column `value`.
- **One place, one treatment.** A place is a table and a field name in it. If it holds a list in **any** row, it is a table for all: an object or plain value there is a list of one.
- `null`, a missing field and an object without fields give no column and no row, also in such a place. List items are never `null`.

All rows of a table have every column that some row of it has, with `null` where a row has none. Rows stand in the order of the records, then of the lists.

**Return a dict from table name to its list of rows**, without empty tables.

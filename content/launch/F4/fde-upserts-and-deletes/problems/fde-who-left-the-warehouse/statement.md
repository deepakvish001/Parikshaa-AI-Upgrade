A staffing agency's client runs warehouses in several towns. Their system never says "this worker left". It only gives us, each night and for **one site at a time**, the full list of the codes that work there. After our first night the list of Bhiwandi had "removed" all workers of Hosur, six helpers whom our own office had typed in, and a man who had joined at ten past two, while the list was on its way.

**Write `compare(table, listing)`.** `listing` has `site`, `made_at` (the minute at which their system wrote the list) and `codes`. A row of `table` has:

- `site` and `code`. Every site numbers its own workers, so the same code at two sites is two people;
- `by_hand`: `true` when our office typed the worker in. The client's system does not know these people, and their codes are never in its lists;
- `saved_at`: the minute at which we last wrote this row;
- `gone`: `true` when the worker is marked as left.

Return a dict of three lists of codes, each code once, in any order:

- `new`: codes in the list that have no row at this site;
- `back`: codes in the list whose row at this site is marked `gone`;
- `gone`: codes of rows at this site that are not marked yet and are not in the list.

A row typed in by hand never goes into any list. Nor does a row that was saved **after** `made_at`: it knows more than the list does. A row saved exactly at `made_at` is judged as usual. Do not change `table`.

**Write `compare(table, listing)`**: compare our table of workers with the full list of **one site**, and find who is new, back or gone.

A staffing client's system never says "this worker left"; it only sends such lists, one site at a time. Our first try "removed" the workers of other sites, helpers typed in by our office, and a man who joined while the list was on its way.

`listing` has `site`, `made_at` (the minute the list was written) and `codes`. A row of `table` has:

- `site` and `code`: the same code at two sites is two people;
- `by_hand`: `true` when our office typed the worker in. These codes are never in the client's lists;
- `saved_at`: the minute we last wrote this row;
- `gone`: `true` when the worker is marked as left.

**Return a dict of three lists of codes**, each code once, in any order:

- `new`: codes in the list that have no row at this site;
- `back`: codes in the list whose row at this site is marked `gone`;
- `gone`: codes of rows at this site that are not marked yet and not in the list.

A row typed in by hand never goes into any list. Nor does a row saved **after** `made_at`, which knows more than the list; one saved exactly at `made_at` is judged as usual. Do not change `table`.

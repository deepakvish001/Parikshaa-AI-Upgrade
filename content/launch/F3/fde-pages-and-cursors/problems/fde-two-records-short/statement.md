Find which records are missing from your copy and why, with few questions to the server.

A trustee asks why the copy of a museum's catalogue has two records fewer than the museum's page says. Reading the whole catalogue again would take a night, but the server can count.

**Write `explain_gap(client, rows, top)`.** `rows` is your copy, a list such as `{"no": 1207, "title": "Dancing figure"}`. The numbers go from `1` to `top`, but many were never used, so a hole in the numbers means nothing by itself. `client` has two questions:

- `client.count(first, last)` returns how many records the museum has with a `no` from `first` to `last`, both included.
- `client.look(no)` returns `"open"`, `"closed"` or `"unused"`. A closed record is counted, but the export may not have it: only the museum may see it.

Every `no` in your copy is also in the museum's catalogue, and nothing has changed since. But your copy can hold the same `no` **more than once**.

With `m` missing records you may ask at most `50 * (m + 1)` questions of both kinds together; the server stops your program after that.

**Return a dict with two lists** of the numbers that your copy does not have, in any order: `lost`, the open ones (our mistake), and `closed`.

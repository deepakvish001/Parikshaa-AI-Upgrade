Mrs. Rao, a trustee, writes: "The museum's page says 100 bronzes. Your copy has 98. Which two are missing, and why?" The copy was made overnight, and reading the whole catalogue again would take another night. But the museum's server can count.

**Write `explain_gap(client, rows, top)`.** `rows` is your copy, a list such as `{"no": 1207, "title": "Dancing figure"}`. The numbers go from `1` to `top`, but many were never used, so a hole in the numbers means nothing by itself. `client` has two questions:

- `client.count(first, last)` returns how many records the museum has with a `no` from `first` to `last`, both included.
- `client.look(no)` returns `"open"`, `"closed"` or `"unused"`. A closed record is counted, but the export may not have it: only the museum may see it.

Every `no` in your copy is also in the museum's catalogue, and nothing has changed since the night. But your copy can hold the same `no` **more than once**.

Return a dict with two lists of the numbers that your copy does not have: `lost`, the open ones (our mistake), and `closed`. Their order does not matter.

The server is slow. With `m` missing records you may ask at most `50 * (m + 1)` questions of both kinds together; the server stops your program after that. The program around your function plays the museum and prints both lists sorted.

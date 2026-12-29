**Write `fill(archive, table)`**: copy an old archive of meter readings into a table that other programs write to at the same time, and **never overwrite a `live` row**.

A town's call centre reports: readings that were corrected this morning show the old number again.

Every row was written by `"live"` (smart meters and the desk's corrections), `"estimate"` (a guess for a missing reading) or your `"archive"`. A missing row is filled from the archive. An `estimate` or an older `archive` row is replaced. A `live` row is left alone.

`archive` is a list of dicts with `meter`, `day` and `kwh`, each meter and day once. `table` has two methods:

- `table.get(meter, day)` returns `None` when there is no such row, else a dict with `kwh`, `by` (who wrote it) and `rev`, a number that starts at 1 and grows with every write to that row.
- `table.put(meter, day, kwh, rev)` writes the row as `"archive"` and returns `True`, but only if the row still has this `rev` (`0`: there is no row). Otherwise it writes nothing and returns `False`.

The other programs may write **between your `get` and your `put`**, more than once. Look at each row once, and again only after a refused `put`: then decide again.

Go through the archive in order. **Return the list of `[meter, day]` that you left alone** because the row was `live`.

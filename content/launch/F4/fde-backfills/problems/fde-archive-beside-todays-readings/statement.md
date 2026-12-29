A town's smart meters send their readings into the new system all day long. Beside that, your job copies the old archive into the same table. On the second day the call centre reports: "Meters that we saw corrected this morning show the old number again."

Three programs write to the table at the same time: `"live"` (the smart meters and the desk's corrections), `"estimate"` (a guess for readings that did not come) and your `"archive"`. The board's rule: **a `live` row is never overwritten by the archive.** A missing row is filled from the archive, and an `estimate` or an older `archive` row is replaced by it.

**Write `fill(archive, table)`.** `archive` is a list of dicts with `meter`, `day` and `kwh`, each meter and day once. `table` has two methods:

- `table.get(meter, day)` returns `None` when there is no such row, else a dict with `kwh`, `by` (who wrote it) and `rev`, a number that grows with every write to that row, from 1.
- `table.put(meter, day, kwh, rev)` writes the row as `"archive"` and returns `True`, but only if the row still has the `rev` that you give; use `0` for "there is no row". Otherwise it writes nothing and returns `False`.

The other programs may write **between your `get` and your `put`**, more than once. Look at each row of the archive once, and again only after a refused `put`: then decide again.

Go through the archive in order. Return the list of `[meter, day]` that you left alone because the row was `live`.

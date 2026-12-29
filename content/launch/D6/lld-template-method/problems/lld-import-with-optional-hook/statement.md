**Write the base class `Importer` and its kinds `PlainImporter` and `PairImporter`**, so that every import goes through the same steps and a kind may change a record on its way, but need not.

The interface `Store` is given: `save(record)` and `close(saved)`.

`Importer(store)` has three methods:

- `run(rows)` takes a list of words. For each row, in order:
  1. It calls `parse(row)`. If that returns the empty text, the row is bad and nothing more happens to it.
  2. It calls `change(record)` once with what `parse` returned. If that returns the empty text, the record is dropped.
  3. It calls `save` on the store with what `change` returned.

  After the last row it calls `close(saved)` once, and returns `saved`: how many records **this** run has saved.
- `parse(row)` is left open. Each kind must write it.
- `change(record)` is the hook. In `Importer` it returns the record as it is, so a kind that needs no change writes nothing.

The two kinds take the store in their constructor and write only `parse`:

- `PlainImporter`: the record is the row itself.
- `PairImporter`: a row `key=value` becomes `key:value`. The row is bad unless it has exactly one `=` with at least one character on each side.

The program has kinds of its own that extend `Importer`, `PlainImporter` and `PairImporter`, some with a `change` of their own. One object may run many times.

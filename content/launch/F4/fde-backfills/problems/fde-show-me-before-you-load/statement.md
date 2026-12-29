**Write `preview(table, sheet)`**: say what a load would change in our table, without changing anything in `table`.

An electricity board typed old meter readings into a sheet. The engineer will not sign before he has seen what it would change.

The load is in the starter as `load(table, sheet)`. It changes `table` itself, and you may call it. Row by row:

- a row whose `kwh` is `null` is skipped;
- the key is the meter number without spaces around it, in capitals, then a space and the day: `"HP-12 2023-04-30"`;
- a key that is in the table gets the new `kwh`; any other key becomes a new row.

**Return a dict** that compares the table after the load with the table of now:

- `"new"`: the keys that are not in the table now;
- `"changed"`: `[key, old, new]` for every key in the table whose reading would be another one;
- `"kept"`: how many rows of the table would keep their reading.

Sort both lists by key. The sheet may name a key several times; only what stands at the end of the load counts.

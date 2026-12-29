The hill division of an electricity board has typed two years of old meter readings into a sheet. The superintending engineer will not sign yet: "First show me what this sheet would change in our table."

The load is already written and runs at night. It is in the starter as `load(table, sheet)`, it changes `table` itself, and you may call it. This is what it does, row by row:

- a row whose `kwh` is `null` is skipped (the gate was locked);
- the key is the meter number without spaces around it, in capitals, then a space and the day: `"HP-12 2023-04-30"`;
- a key that is in the table gets the new `kwh`; any other key becomes a new row.

**Write `preview(table, sheet)`.** It changes nothing in `table` and returns a dict that says what `load` would leave behind, compared with the table of now:

- `"new"`: the keys that are not in the table now;
- `"changed"`: `[key, old, new]` for every key in the table whose reading would be another one, with the two readings;
- `"kept"`: how many rows of the table would keep their reading.

Sort both lists by key. The sheet may name a key several times; only what stands at the end of the load counts.

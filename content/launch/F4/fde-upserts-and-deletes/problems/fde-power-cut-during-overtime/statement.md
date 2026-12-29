**Write `load(store, batch)`**: add a batch of overtime minutes to the workers' totals, so that every line counts **exactly once**, even when the batch is run again after a power cut.

A staffing agency pays by these totals. The power failed in the middle of a batch, the operator rightly ran it again, and some workers were paid twice.

A batch is `{"batch": "OT-7", "lines": [{"worker": "W1", "minutes": 60}, ...]}`. Its name belongs to this batch only, and its lines come in the same order each time. Two lines can look exactly alike, and both count.

`store` is a small database that survives the power cut:

- `store.read(key)` returns the value under `key` (a text), or `None`;
- `store.write(changes)` writes a dict of `key: value`, **all of it or nothing**, at most 20 keys.

A worker's total is under the key `"minutes/" + worker`, and starts from 0 when there is none. All other keys are yours, for whatever you want to remember.

A power cut can stop your function at any `write`. That write is not done, and an exception ends `load`; do not catch it. Later the same batch is run again.

**Once a batch has run to its end, each of its lines must be in the totals exactly once**, however often it was run and wherever it was cut, also when it is run again after that. `load` returns nothing.

A staffing agency's sites send overtime in batches. Our loader **adds** each line to the worker's total of minutes, and payday pays the total. On Saturday the power failed in the middle of a batch. The operator did the right thing and ran it again, and 31 workers were paid for some hours twice.

A batch is `{"batch": "OT-7", "lines": [{"worker": "W1", "minutes": 60}, ...]}`. Its name is never used for another batch, and its lines are the same, in the same order, each time it comes. Two lines of a batch can look exactly alike and both count: a worker may do an hour before and an hour after the shift.

**Write `load(store, batch)`.** `store` is a small database that survives the power cut:

- `store.read(key)` returns the value under `key` (a text), or `None` when there is none;
- `store.write(changes)` writes a dict of `key: value`, **all of it or nothing**. One write takes at most 20 keys.

A worker's total is under the key `"minutes/" + worker`; one who has no total yet starts from 0. All other keys are yours, for whatever you want to remember. A power cut can stop your function at any `write`: that write is not done, and `load` ends there (an exception flies through it; do not catch it). Later the operator runs the same batch again.

However often a batch is run and wherever it was cut, once it has run to its end **each of its lines must be in the totals exactly once**. The same must hold when it is run again after that.

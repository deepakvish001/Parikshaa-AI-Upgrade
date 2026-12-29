Delete one patient's data from all stores, in an order in which no copying job brings it back.

A pathology lab deleted a patient from its search page. The next morning she was back: every night, jobs copy the reports to the search page, the booking desk to the reports, and so on.

**Write `forget_tonight(desk, patient)`.** It runs every night before those jobs, until all is done. `desk` gives you:

- `desk.today`: a day like `"2026-11-30"`.
- `desk.stores()`: the names of all stores.
- `desk.copies()`: pairs `[source, target]`. Each night the records of `source` that still show the patient are copied to `target`. The pairs never form a circle.
- `desk.find(store)`: the records that still show the patient. Each has `id`, `people` (the cards of everybody in it), `keep_until` (a day or `None`).
- `desk.delete(store, id)`: deletes a record.
- `desk.blank(store, id)`: takes only this patient out of a record.

`find`, `delete` and `blank` raise `Busy` when a store does not answer; it stays silent all night.

1. Touch a store, even with `find`, only after **every store copied into it is clean tonight**.
2. Call `find` once and take the records in the order you get them. Use `blank` if other people are in the record, or the law says to keep it: `today` is not later than `keep_until`. Otherwise use `delete`.
3. If a store raises `Busy` at any moment, leave it for tonight and go on with others. What is done stays done.
4. A store is **clean** when it was touched tonight and never raised `Busy`, even if it held nothing. Last night does not count.

**Return a dict of three lists of store names**, in any order: `clean`; `busy`, those that raised `Busy`; `waiting`, those you may not touch tonight.

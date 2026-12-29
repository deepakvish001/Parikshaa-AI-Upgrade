A patient asked a pathology lab to delete her data. The lab deleted her from the search page the same day. The next morning she was back: every night, copying jobs fill the search page from the reports, the reports from the booking desk, and so on.

**Write `forget_tonight(desk, patient)`.** It runs once a night, before the copying jobs, until everything is done. `desk` gives you:

- `desk.today`, a day like `"2026-11-30"`.
- `desk.stores()`, the names of all stores.
- `desk.copies()`, pairs `[source, target]`: each night, the records of `source` that still show the patient are copied to `target`. The pairs never lead round in a circle.
- `desk.find(store)`, the records there that still show the patient. Each has `id`, `people` (the cards of all the people in it), and `keep_until`, a day or `None`.
- `desk.delete(store, id)` deletes a record.
- `desk.blank(store, id)` takes only this patient out of a record and leaves the rest.

`find`, `delete` and `blank` raise `Busy` when a store does not answer. It will not answer any more this night.

**Rules**

1. You may touch a store, even with `find`, only after **every store that is copied into it is clean tonight**. Otherwise its records would come back.
2. In a store that may be touched, call `find` once and take the records in the order you get them. Use `blank` if there are other people in the record, or if the law says to keep it: `today` is not later than `keep_until`. Use `delete` for all others.
3. If the store raises `Busy` at any moment, leave it for tonight and go on with other stores. What is done already stays done.
4. A store is **clean** when it was touched tonight and never raised `Busy`, also if it held nothing. Being clean last night does not count.

Return a dict of three lists of store names, in any order: `clean`; `busy`, those that raised `Busy`; and `waiting`, those you may not touch tonight.

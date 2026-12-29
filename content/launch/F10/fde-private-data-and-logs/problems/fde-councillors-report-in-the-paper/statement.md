A councillor's test result was in the morning paper. The lab's owner asks you: "Who in our lab saw it?" You have the lab system's own list of events. Not every way of seeing a report is called "open".

**Write `who_read(patient, since, until, reports, events)`.** Times are texts like `"2026-11-03 09:14"`, days like `"2026-11-03"`.

`reports` has one dict for each report: `id`, `patient`, `centre`, and `made`, the time when it was made.

`events` are in no order. Look at those with `since ≤ at ≤ until`. Each has `at`, `staff`, `act`, and more by its `act`:

- `open` and `print` have `report`, one ID.
- `search` has `shown`, the IDs in the list on the screen. **The list shows the results too, so every report in it was seen.**
- `export` has `centre`, `first` and `last`, two days. The file holds each report of that centre which was made from the day `first` to the day `last`, both included, and which **was already made** at the time of the export.
- Any other `act` shows no report.

If an event has `by` and it is not `None`, somebody from support was working under the name of `staff`: the person who saw it is the one in `by`.

An event with `refused` equal to `true` was stopped by the system, and nothing was seen.

Return a dict:

- `readers`: one dict for each person who saw a report of `patient`: `who`; `times`, the number of such events; `first` and `last`, the time of the earliest and the latest one; `reports`, the IDs of this patient's reports they saw, sorted, without repeats. Sort the readers by `first`, then by `who`.
- `refused`: the names of the people who were stopped at least once when they would have seen a report of `patient`, sorted, without repeats. A name can stand in both parts.

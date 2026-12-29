From a lab system's events, find everybody who saw a report of one patient.

A councillor's test result was in the morning paper, and the lab's owner asks who saw it. Not every way of seeing a report is called "open".

**Write `who_read(patient, since, until, reports, events)`.** Times are texts like `"2026-11-03 09:14"`, days like `"2026-11-03"`.

- `reports`: each has `id`, `patient`, `centre`, and `made`, a time.
- `events`: in no order. Each has `at`, `staff`, `act`, and more by its `act`. Only those with `since ≤ at ≤ until` count.

What an `act` shows:

- `open`, `print`: the one ID in `report`.
- `search`: every ID in `shown`, because **the list on the screen shows the results too**.
- `export`: each report of `centre` made from the day `first` to the day `last`, both included, that **was already made** at the time of the export; a report made in that same minute counts.
- Any other `act`: no report.

If `by` is there and not `None`, the person who saw it is the one in `by`, not `staff`: support was working under that name. If `refused` is `true`, the event was stopped and nothing was seen; the person stopped is found in the same way, `by` before `staff`.

**Return a dict:**

- `readers`: one dict for each person who saw a report of `patient`: `who`; `times`, the number of such events; `first` and `last`, the time of the earliest and latest; `reports`, the IDs of this patient's reports they saw, sorted, without repeats. Sort the readers by `first`, then `who`.
- `refused`: the people stopped at least once when they would have seen a report of `patient`, sorted, without repeats. A name can stand in both parts.

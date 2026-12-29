A pathology lab may not keep its records for ever, so a nightly job deletes the old ones. Last month it also deleted slides that a court had asked for. Your version must know what it may not touch.

**Write `night_clean(today, keep, records, holds)`.** Dates are texts like `"2026-11-30"`.

**Records.** Each has `id`, `kind`, `patient`, `made` and `amended` (the day of its last correction, or `None`). `keep` says for how many days each kind is kept. The days count from `made`, or from `amended` if that is later. With 90 days, a record is still there on the 90th day after and goes in the night of the 91st.

- A kind that is not in `keep` is never deleted: its `id` goes into `ask`, whether there is a hold or not.
- Some records have `of`, the `id` of the report they belong to, such as a slide photo. **Such a record shares the fate of its report**, whatever its own kind, dates and patient say. If that report is not in `records`, the photo goes into `ask`. A report named in `of` has no `of` itself.

**Holds.** Each has a `case`, a `patient`, `from`, `to`, `placed` and `lifted` (or `None`). It protects the patient's records whose `made` lies from `from` to `to`, both days included. It is in force from the day `placed` until the day **before** `lifted`.

Return a dict with three parts:

- `delete`: the `id`s to delete tonight.
- `held`: for each `id` that would be deleted tonight if there were no holds, the `case` names of the holds that protect it. A record that is not old enough is not named here.
- `ask`: the `id`s somebody must look at.

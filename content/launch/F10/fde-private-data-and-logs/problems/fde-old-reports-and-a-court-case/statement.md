Choose which old records to delete tonight, and spare those that a court case protects.

A pathology lab may not keep its records for ever. Last month its nightly job also deleted slides that a court had asked for.

**Write `night_clean(today, keep, records, holds)`.** Dates are texts like `"2026-11-30"`.

- `keep`: for how many days each kind is kept.
- `records`: each has `id`, `kind`, `patient`, `made`, `amended` (its last correction, or `None`), and some have `of`.
- `holds`: each has `case`, `patient`, `from`, `to`, `placed`, `lifted` (or `None`).

1. The days count from `made`, or from `amended` if that is later. With 90 days, a record is still there on the 90th day after and goes in the night of the 91st.
2. A kind that is not in `keep` is never deleted: its `id` goes into `ask`, hold or not.
3. `of` is the `id` of the report a record belongs to, such as a slide photo. **It shares the fate of its report**, whatever its own kind, dates and patient say. If that report is not in `records`, the photo goes into `ask`. A report named in `of` has no `of` itself.
4. A hold protects the patient's records with `made` from `from` to `to`, both included. It is in force from the day `placed` until the day **before** `lifted`.

**Return a dict:**

- `delete`: the `id`s to delete tonight.
- `held`: for each `id` that would go tonight without holds, the `case` names of the holds that protect it. Records not old enough are not named here.
- `ask`: the `id`s somebody must look at.

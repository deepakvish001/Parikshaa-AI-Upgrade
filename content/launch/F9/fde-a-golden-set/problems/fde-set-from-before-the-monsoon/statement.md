A crop advice line made its test set in April. By September the helper gets 91 percent, and still an agronomist finds a "right" answer in the set that names a spray which was withdrawn in July. The set marks the helper down for being up to date. And since the rains nobody asks what they asked in April.

**Write `look_over(golden, notes, calls, today)`.** All dates are texts such as `"2026-07-01"`.

- `golden`: the test questions, each with `id`, `kind`, `checked`, the day an agronomist last confirmed its answer, and `notes`, the ids of the advice notes that the answer rests on (at least one).
- `notes`: what happened to the notes, sorted by day: `{"note": ..., "on": ..., "what": ...}`, where `what` is `"changed"` or `"withdrawn"`. A withdrawn note that is changed later is in force again. An entry with a day **after** `today` is only announced: ignore it.
- `calls`: a dict from a kind to the number of real calls of the last 60 days, each at least 1.

Sort every question into the first group that fits:

1. **retire**: one of its notes is withdrawn as of `today`, that is, the last entry of the note up to `today` says `"withdrawn"`.
2. **recheck**: one of its notes has an entry up to `today` that is **on the day** of `checked` or later.
3. Otherwise the question is **good**.

Then compare the good questions with real use. A kind in `calls` is **thin** when its share of the good questions is **less than half** of its share of the calls. When no question is good, every kind in `calls` is thin.

Return a dict with `retire` and `recheck`, the ids in the order of `golden`, and `thin`, the kinds in alphabetical order.

Check which questions of a test set are out of date, and which kinds of question it has too few of.

A crop advice line made its test set in April. One "right" answer in it names a spray that was withdrawn in July, and since the rains farmers ask other things.

**Write `look_over(golden, notes, calls, today)`.** All dates are texts such as `"2026-07-01"`.

- `golden`: the test questions, each with `id`, `kind`, `checked` (the day its answer was last confirmed) and `notes` (the ids of the advice notes the answer rests on, at least one).
- `notes`: what happened to the notes, sorted by day: `{"note": ..., "on": ..., "what": ...}`, where `what` is `"changed"` or `"withdrawn"`. A withdrawn note that is changed later is in force again. Ignore an entry with a day **after** `today`.
- `calls`: a dict from a kind to its number of real calls in the last 60 days, each at least 1.

Sort every question into the first group that fits:

1. **retire**: for one of its notes, the last entry up to `today` says `"withdrawn"`.
2. **recheck**: one of its notes has an entry up to `today` that is **on the day** of `checked` or later.
3. Otherwise the question is **good**.

A kind in `calls` is **thin** when its share of the good questions is **less than half** of its share of the calls. When no question is good, every kind in `calls` is thin.

**Return** a dict with `retire` and `recheck`, the ids in the order of `golden`, and `thin`, the kinds in alphabetical order.

In March the crop advice line's helper got 41 of 50 test questions right, in June only 37 of 52. The funder asks: "Did it get worse?" But the set was changed in between: questions came in, answers were corrected, some were thrown out.

**Write `compare(log, old, new)`.** `log` is a list of changes in the order in which they were made. Each has `v`, the version of the set that it belongs to, `op` and `id`:

- `"add"`: the question comes into the set with its `text` and `answer`.
- `"fix"`: the entry has a new `text`, a new `answer` or both. What it does not name stays as it was.
- `"retire"`: the question leaves the set. It may be added again later.

`v` never gets smaller along the list. **Version `x` of the set** is what you have after all entries with `v` of `x` or less.

`old` and `new` are two test runs, each a dict with `v`, the version it used, and `passed`, the ids that were answered well.

A question is **fair** when it is in both versions with the same `text` **and** the same `answer`. Return:

- `old`: `[passed, questions]` over the whole version of the old run;
- `new`: the same for the new run;
- `fair_old`, `fair_new`: the same two lists over the fair questions only.

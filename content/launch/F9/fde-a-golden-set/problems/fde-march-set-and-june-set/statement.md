Compare two test runs fairly although the test set was changed between them.

A crop advice line's helper did worse in June than in March. But questions were added, corrected and thrown out in between.

**Write `compare(log, old, new)`.** `log` is a list of changes, oldest first. Each has `v` (the version of the set it belongs to), `op` and `id`:

- `"add"`: the question comes into the set with its `text` and `answer`.
- `"fix"`: the question gets a new `text`, a new `answer` or both. The other stays as it was.
- `"retire"`: the question leaves the set; it may be added again later.

`v` never gets smaller along the list. **Version `x` of the set** is what you have after all entries with `v` of `x` or less.

`old` and `new` are the two runs, dicts with `v` (the version used) and `passed` (the ids answered well).

A question is **fair** when it is in both versions with the same `text` **and** the same `answer`.

**Return** a dict with:

- `old`: `[passed, questions]` over the whole version of the old run;
- `new`: the same for the new run;
- `fair_old`, `fair_new`: the same two lists over the fair questions only.

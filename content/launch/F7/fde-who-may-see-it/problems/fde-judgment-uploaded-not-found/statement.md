"I uploaded the judgment at nine, and at noon the helper still says that there is none." The indexing job had stopped four days before, and nobody knew. Kavita from the firm's IT desk now wants a check every ten minutes that compares the shelf with the index and tells her what is wrong.

**Write `check_index(files, parts, now, grace)`.** All times are whole minutes.

- `files` is the shelf, the truth: `{"id", "rev", "changed", "readers"}`. `changed` is when the file (its text or its readers) last changed. `readers` are the names who may read it.
- `parts` is what the index holds: `{"file", "rev", "part", "of", "readers"}`. A file is cut into parts numbered 1 to `of`. All parts of one `rev` of a file have the same `of`. The job sometimes writes a part twice; that does no harm.

Give each file **at most one** word, the first that fits.

**Urgent**, reported at once, however fresh the change is, because someone may see too much:

1. `"gone"`: the index has parts of a file that is not on the shelf.
2. `"open"`: at least one of its parts, of whatever `rev`, names a reader who is **not** among the file's `readers`.

**Late**, reported only when `now - changed` is `grace` or more, because the job needs some time:

3. `"missing"`: the index has no part of it.
4. `"old"`: at least one part has another `rev` than the file, or lacks one of the file's `readers`.
5. `"torn"`: some number from 1 to `of` has no part.

Return `{"urgent": [...], "late": [...], "since": ...}`. Both lists hold pairs `[id, word]`, sorted by `id`. `since` is the smallest `changed` among the files in `late`, or `None`: about that long the job has been behind.

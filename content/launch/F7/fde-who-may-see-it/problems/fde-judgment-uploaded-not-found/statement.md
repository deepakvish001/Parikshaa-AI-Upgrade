**Write `check_index(files, parts, now, grace)`: compare the file shelf with the search index and report what is wrong.**

A law firm's indexing job stopped, and nobody knew for four days. New files were not found.

All times are whole minutes.

- `files` is the shelf, the truth: `{"id", "rev", "changed", "readers"}`. `changed` is when the file's text or readers last changed. `readers` are the names who may read it.
- `parts` is the index: `{"file", "rev", "part", "of", "readers"}`. A file is cut into parts numbered 1 to `of`. All parts of one `rev` of a file have the same `of`. A part may stand there twice; that does no harm.

Give each file **at most one** word, the first that fits.

**Urgent**, always reported:

1. `"gone"`: the index has parts of a file that is not on the shelf.
2. `"open"`: at least one of its parts, of whatever `rev`, names a reader who is **not** among the file's `readers`.

**Late**, reported only when `now - changed` is `grace` or more:

3. `"missing"`: the index has no part of it.
4. `"old"`: at least one part has another `rev` than the file, or lacks one of the file's `readers`.
5. `"torn"`: some number from 1 to `of` has no part.

**Return `{"urgent": [...], "late": [...], "since": ...}`.** Both lists hold pairs `[id, word]`, sorted by `id`. `since` is the smallest `changed` among the files in `late`, or `None`.

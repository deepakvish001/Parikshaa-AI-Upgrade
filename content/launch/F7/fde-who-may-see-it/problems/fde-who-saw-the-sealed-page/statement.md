**Write `who_saw(trail, file, rev)`: find out from a law firm's audit trail who has seen a sealed page, and when first.**

A judge asks. The page came into `file` with revision `rev`, and every later revision has it too. Few people opened the file; most read **answers** that a helper wrote from it, or answers written from those answers.

`trail` is a list of lines, **in no order**, some of them twice. `at` is a text like `2026-03-02T12:05`; the earlier time is the smaller text.

- `{"kind": "open", "at", "who", "file", "rev"}`: `who` opened this revision of a file.
- `{"kind": "answer", "at", "who", "id", "found", "sources", "used"}`: the helper wrote the answer `id` and showed it to `who`. It was written from `sources`, a list of `[file, rev]`, and from the earlier answers `used`, a list of IDs. `found` are files that the search brought but the model never got: nobody saw them.
- `{"kind": "pass", "at", "who", "id"}`: `who` was passed the answer `id` and read it at that moment.

Rules:

1. An answer **carries** the page when one of its sources is `file` in revision `rev` or later, or when an answer it used carries the page. An answer never uses itself, directly or by a detour.
2. Some lines are lost, so `used` or a `pass` may name an answer that has **no `answer` line**. An answer is **unclear** when it does not carry the page as far as the trail shows, but is such a lost answer or used an unclear one.

**Return `{"saw": [...], "unclear": [...]}`:**

- `saw`: every person who opened the file in revision `rev` or later, or was shown or passed an answer that carries the page. An entry is `{"who", "at", "how"}` for the **first** such moment; `how` is `"file"` or the answer's ID. With several at that same moment take `"file"` first, then the smallest ID (as text). Sort the entries by `at`, then by `who`.
- `unclear`: the names, sorted, of all who are not in `saw` but were shown or passed an unclear answer.

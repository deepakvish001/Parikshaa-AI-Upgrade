A judge wants to know by tomorrow: who in the firm has seen the sealed page of a witness statement, and when first? The page came into file `F-88` with revision 3; every later revision has it too, the earlier ones do not. The helper leaves a trail, but few people ever opened the file. Most of them read **answers** that were written from it, or answers written from those answers.

**Write `who_saw(trail, file, rev)`.** Return `{"saw": [...], "unclear": [...]}`.

`trail` is a list of lines from three servers. They are **in no order**, and some lines came twice. `at` is a text like `2026-03-02T12:05`; the earlier time is the smaller text.

- `{"kind": "open", "at", "who", "file", "rev"}`: `who` opened this revision of a file.
- `{"kind": "answer", "at", "who", "id", "found", "sources", "used"}`: the helper wrote the answer `id` and showed it to `who`. It was written from `sources`, a list of `[file, rev]`, and from the earlier answers `used`, a list of IDs. `found` are files that the search brought but the model never got: nobody saw them.
- `{"kind": "pass", "at", "who", "id"}`: the answer `id` was passed on to `who`, who read it at that moment.

An answer **carries** the page when one of its sources is `file` in revision `rev` or a later one, or when one of the answers it used carries the page. An answer never uses itself, directly or by a detour.

One server lost part of its lines. So `used` or a `pass` may name an answer that has **no `answer` line**. Nobody knows what was in it. An answer is **unclear** when it does not carry the page as far as the trail shows, but it is such a lost answer itself, or used one that is unclear.

- `saw`: every person who opened the file in revision `rev` or later, or who was shown or passed an answer that carries the page. An entry is `{"who", "at", "how"}` for the **first** such moment; `how` is `"file"`, or the ID of the answer. If one person has several at the same first moment, `"file"` comes first, then the smallest ID (as text). Sort the entries by `at`, then by `who`.
- `unclear`: the names of all who are not in `saw` but were shown or passed an unclear answer, sorted. The judge must be told that we cannot say.

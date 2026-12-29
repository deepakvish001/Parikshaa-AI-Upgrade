Omar, a trainee, typed the names of two steel companies into the firm's search. He saw one old newspaper cutting, and above it: `14 files found`. Next to it was a link `next page`, which led to an empty page. By the evening the trainees' room knew that a merger was being prepared. No closed file was ever opened. The numbers were enough.

**Write `page(engine, person, size, after, cap)`.** It makes one page of results for one fixed question. **Nothing it returns may depend on files that the person may not open.** Return `{"hits": [...], "count": ..., "next": ...}`.

`engine` searches the whole firm:

- `engine.batch(start)` returns up to 10 hits from place `start` on, places counted from 0. A hit is `{"id", "score", "readers"}`. The order is fixed: the higher score first, with equal scores the smaller `id` (as text). Fewer than 10 hits, or none, mean the end.
- `engine.total()` returns the number of hits in the whole firm.

The person is `{"name", "groups"}` and may open a file when `readers` holds their name or one of their groups.

- `hits`: the next `size` files that the person may open, as pairs `[id, score]`, in the engine's order. When `after` is `None`, begin at the top. Otherwise `after` is what you returned as `next` for the page before, and the page begins with the first file they may open that comes **after that place** in the order.
- `next`: `None` when no further file that they may open follows. Otherwise the pair `[id, score]` of the **last hit on this page**. The person can read this value in the link, so it must not tell them a place among all files.
- `count`: how many files of the whole result they may open, not only from this page on. If there are `cap` or more, return `cap` (the page then says `cap or more`).

Files and rights change while somebody turns the pages: the file that `after` names may have been closed or deleted since. The next page must still go on from its place.

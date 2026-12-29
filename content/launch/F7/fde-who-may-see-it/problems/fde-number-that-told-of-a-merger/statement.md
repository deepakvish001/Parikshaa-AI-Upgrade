**Write `page(engine, person, size, after, cap)`: make one page of search results that tells nothing about files the person may not open.**

In a law firm a trainee saw one hit, a count of all files found, and a link to an empty next page. The numbers alone told him that a merger was being prepared. **Nothing you return may depend on files that the person may not open.**

`engine` searches the whole firm for one fixed question:

- `engine.batch(start)` returns up to 10 hits from place `start` on, places counted from 0. A hit is `{"id", "score", "readers"}`. The higher score comes first; with equal scores the smaller `id` (as text). Fewer than 10 hits, or none, mean the end.
- `engine.total()` returns the number of hits in the whole firm.

The person is `{"name", "groups"}` and may open a file when `readers` holds their name or one of their groups.

**Return `{"hits": [...], "count": ..., "next": ...}`:**

- `hits`: the next `size` files that the person may open, as pairs `[id, score]`, in the engine's order. When `after` is `None`, begin at the top. Otherwise `after` is the `next` of the page before, and the page begins with the first file they may open **after that place** in the order.
- `next`: `None` when no further file that they may open follows. Otherwise the pair `[id, score]` of the **last hit on this page**.
- `count`: how many files of the whole result they may open, not only from this page on. If there are `cap` or more, return `cap` (the page shows `cap or more`).

Files and rights change between pages. The file that `after` names may be closed or deleted by now; the next page must still go on from its place.

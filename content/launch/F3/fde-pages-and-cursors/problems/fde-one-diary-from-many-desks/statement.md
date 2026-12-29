Merge the moves of several desks into one diary in order of time, and read no more pages than you must.

After a theft an auditor wants this diary of a museum's objects. Each desk, one of them in London, keeps its own long list, and the auditor reads only the first part.

**Write `first_moves(desks, need)`.** A desk has a `name` and `desk.page(cursor)`, which makes one call and returns `{"moves": [...], "next": ...}`. The first page has the cursor `None`; after the last page `next` is `None`. A page can be empty although others follow. A move is `{"at": "2026-03-02T09:30:00+05:30", "object": "C-12"}`.

- `at` is the local time **with its distance from UTC**: `+05:30`, `-05:00`, or `Z` for UTC itself. `09:30+05:30` and `04:00Z` are the same moment. One desk can use different distances.
- Each desk's moves are already in the order in which they happened.
- Moves of the same moment: first those of the desk that stands earlier in `desks`; within a desk its own order.

**Ask for a page only when you must.**

1. Ask only when you are about to choose the next move for the diary, and hold no unused move of some desk that has more pages.
2. Then ask this desk, page after page, until you hold a move of it or it has ended.
3. When the diary has `need` moves, ask nobody any more.

**Return the first `need` moves of the diary**, each as `[desk name, object]`. If all desks together have fewer, return them all.

After a theft an auditor wants one diary: every movement of an object, from all desks of the museum, in the order in which it happened. Coins, photos, manuscripts and a loan office in London each keep their own system. The desks' lists are long, and the auditor reads only the first part, so your code must not fetch everything.

**Write `first_moves(desks, need)`.** Return the first `need` moves of the common diary, each as `[desk name, object]`. If all desks together have fewer, return them all.

A desk has a `name` and `desk.page(cursor)`, which makes one call and returns `{"moves": [...], "next": ...}`. The first page has the cursor `None`; after the last page `next` is `None`. A page can be empty although others follow. A move is `{"at": "2026-03-02T09:30:00+05:30", "object": "C-12"}`.

- `at` is the local time **with its distance from UTC**: `+05:30`, `-05:00`, or `Z` for UTC itself. `09:30+05:30` and `04:00Z` are the same moment. One desk can use different distances.
- Each desk's moves are already in the order in which they happened.
- Moves of the same moment: first those of the desk that stands earlier in `desks`; within a desk its own order.

**Ask for a page only when you must.** You are about to choose the next move for the diary, and you hold no unused move of some desk that has more pages: only then ask this desk, page after page, until you hold a move of it or it has ended. When the diary has `need` moves, ask nobody any more.

The program around your function plays the desks. It prints the diary and how many pages each desk was asked for.

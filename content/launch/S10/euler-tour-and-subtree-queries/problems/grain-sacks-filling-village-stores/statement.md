Fill village grain stores in a fixed visiting order, and report subtree totals.

`n` villages form a tree with village `1` at the top; every other village `v` has a path up to `parent[v]`. Store `v` holds at most `cap[v]` sacks. All start empty.

A **round from `v`** visits `v` first, then each of its lower neighbours one by one, **smaller number first**, finishing everything below one before the next.

There are `q` events:

- `1 v L`: a round from `v` with `L` sacks. Each store takes as many as still fit. The round ends when sacks run out or all are visited. Leftover sacks are taken back.
- `2 v`: **report the total sacks now in `v` and all villages below it.**
- `3 v`: only the store of `v` is emptied.

Write the function `storeTotals(n, parent, cap, events)` (in Python and C: `store_totals`) that returns one total for every event of type 2.

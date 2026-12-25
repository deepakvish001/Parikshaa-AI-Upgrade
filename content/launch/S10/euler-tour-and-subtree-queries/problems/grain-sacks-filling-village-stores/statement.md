A hill region has `n` villages. Village `1` is at the top, and every other village `v` has one path up to `parent[v]`, so the villages form a tree. Village `v` has a grain store that holds at most `cap[v]` sacks. All stores start empty.

A **porter's round from `v`** visits `v` and every village below it in this order: first the village itself, then each of its lower neighbours one by one, **smaller number first**, finishing all villages below one neighbour before going to the next.

There are `q` events:

- `1 v L`: porters start a round from `v` with `L` sacks. At each village they put into the store as many sacks as still fit. The round ends when the sacks run out or the round is over. Sacks left over are taken back.
- `2 v`: **report the total number of sacks now stored in `v` and all villages below it.**
- `3 v`: the store of village `v` (only that one) is emptied.

Write the function `storeTotals(n, parent, cap, events)` (in Python and C: `store_totals`) that returns one total for every event of type 2.

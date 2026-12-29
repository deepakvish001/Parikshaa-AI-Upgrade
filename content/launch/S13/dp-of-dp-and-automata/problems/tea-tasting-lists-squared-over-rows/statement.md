**Find the sum of `v · v` over all `k^n` rows**, modulo `1000000007`.

- `n` cups stand in a row, and every cup holds one of `k` kinds of tea. So there are `k^n` different rows.
- A taster walks along the row once, from left to right, drinking or not at each cup, and writes the kinds of the cups drunk, in this order. This is a **list**. The empty list is allowed.
- Two lists are the same when they have the same kinds in the same order, even if they came from different cups.
- For one row, `v` is the number of different lists that can be got from it. For the row `A A B` the lists are: empty, `A`, `B`, `AA`, `AB`, `AAB`. So `v = 6`.
- Two tasters walk along the same row, each alone, so together they can bring back `v · v` pairs of lists.

Write the function `pairsOfLists(n, k)` (in Python and C: `pairs_of_lists`) that returns this number.

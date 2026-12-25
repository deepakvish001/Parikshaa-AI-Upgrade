At a tea auction `n` cups stand in a row, and every cup holds one of `k` kinds of tea. So there are `k^n` different rows.

A taster walks along the row once, from left to right. At each cup he drinks or he does not. He writes the kinds of the cups he drank, in this order. What he has written at the end is his **list**. The empty list is allowed too. Two lists are the same when they have the same kinds in the same order, even if they came from different cups.

For one row, let `v` be the number of different lists that a taster can bring back from it. For the row `A A B` the lists are: empty, `A`, `B`, `AA`, `AB`, `AAB`. So `v = 6`.

Two tasters walk along the same row, each on his own, so together they can bring back `v · v` pairs of lists.

**Find the sum of `v · v` over all `k^n` rows**, modulo `1000000007`.

Write the function `pairsOfLists(n, k)` (in Python and C: `pairs_of_lists`) that returns this number.

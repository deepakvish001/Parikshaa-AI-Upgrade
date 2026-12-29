Find when the `k`-th sack arrives, and which porter brings it.

- There are `n` porters. All start at minute `0` and never stop, except for breaks.
- Porter `i` needs `a` minutes to bring one sack. After every `s` sacks they take a tea break of `r` minutes. Each porter has their own `a`, `s` and `r`.
- A sack **arrives** at the minute its porter reaches the shop.
- Sacks are counted in arrival order. Same minute: smaller porter number first.

**Find the minute of the `k`-th arrival and that porter's number.**

Write the function `kthSack(n, k, a, s, r)` (in Python and C: `kth_sack`) that returns the minute and the porter.

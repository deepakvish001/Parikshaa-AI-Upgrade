Count the pairs of orders from different lanes whose laddoos add up to a multiple of `k`. There are `n` orders. Order `i` asks for `qty[i]` laddoos and comes from lane `lane[i]`. A box holds exactly `k` laddoos.

Two orders can go on one trip if **they come from different lanes** and `qty[i] + qty[j]` is a multiple of `k`.

**Count the pairs of orders that can go on one trip.** This is only a count of possible pairs, so one order may be part of many of them. The pair `(i, j)` is the same as `(j, i)`.

Write the function `countPairs(n, k, qty, lane)` (in Python and C: `count_pairs`).

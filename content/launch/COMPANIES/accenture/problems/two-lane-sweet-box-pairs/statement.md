A sweet stall has `n` festival orders. Order `i` asks for `qty[i]` laddoos and comes from lane number `lane[i]`. A box holds exactly `k` laddoos.

The stall can send two orders out on one trip if **the two orders come from different lanes** and their laddoos together fill whole boxes, with none left over: `qty[i] + qty[j]` is a multiple of `k`.

**Count the pairs of orders that can go on one trip.** This is only a count of possible pairs, so one order may be part of many of them. The pair `(i, j)` is the same as `(j, i)`.

Write the function `countPairs(n, k, qty, lane)` (in Python and C: `count_pairs`).

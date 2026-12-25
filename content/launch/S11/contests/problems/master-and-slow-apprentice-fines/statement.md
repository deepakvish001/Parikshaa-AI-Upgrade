A master smith and his apprentice each have their own anvil. This morning they have `n` orders. The master needs `t[i]` minutes for order `i`. The apprentice is slower: he needs `k · t[i]` minutes for the same order.

Both start at minute `0`. Each order is made by one of the two, from start to end. A smith makes one order at a time.

Every customer is waiting. If order `i` is finished at minute `F`, the shop pays him a fine of `w[i] · F`.

**Decide who makes which order, and in what sequence, so that the total fine is as small as possible.** Print that total.

Write the function `smallestFine(n, k, t, w)` (in Python and C: `smallest_fine`) that returns it.

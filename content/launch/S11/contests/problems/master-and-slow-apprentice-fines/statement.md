There are `n` orders and two workers, a master and a slower apprentice. The master needs `t[i]` minutes for order `i`; the apprentice needs `k · t[i]` minutes for it.

- Both start at minute `0`.
- Each order is made by one of the two, from start to end. A worker makes one order at a time.
- If order `i` is finished at minute `F`, the shop pays a fine of `w[i] · F`.

**Decide who makes which order, and in what sequence, so that the total fine is as small as possible.** Print that total.

Write the function `smallestFine(n, k, t, w)` (in Python and C: `smallest_fine`) that returns it.

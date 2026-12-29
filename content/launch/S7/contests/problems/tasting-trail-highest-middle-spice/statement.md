Find the largest middle spice over all trails from counter `1` to counter `n`.

- There are `n` counters. Counter `i` has spice level `s[i]`.
- There are `m` **one-way** lanes from counter `u` to counter `v`, always `u < v`.
- You taste **every** counter on the trail, the first and last too.
- **Middle spice**: write the trail's levels in increasing order. With `k` of them, take position `(k + 1) / 2`, rounded down (positions start at 1). So for `2 9` it is `2`.

**Return the largest middle spice. If there is no trail, the answer is `-1`.**

Write the function `bestMiddle(n, s, lanes)` (in Python and C: `best_middle`) that returns it.

The college food fest has `n` counters. Counter `i` serves a dish with spice level `s[i]`. There are `m` **one-way** lanes. A lane goes from counter `u` to counter `v`, and always `u < v`.

You start at counter `1`, follow lanes, and stop at counter `n`. You taste the dish at **every** counter on your trail, the first and the last one too.

The **middle spice** of a trail is found like this: write its spice levels in increasing order. If there are `k` of them, take the one at position `(k + 1) / 2`, rounded down (positions start at 1). So for `2 9` the middle spice is `2`.

**Find the largest middle spice over all trails from counter `1` to counter `n`.** If there is no trail at all, the answer is `-1`.

Write the function `bestMiddle(n, s, lanes)` (in Python and C: `best_middle`) that returns it.

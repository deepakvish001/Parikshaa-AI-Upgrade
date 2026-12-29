Find the smallest cart capacity that delivers all sacks, in queue order, within `T` minutes.

- There are `n` sacks in a queue. Sack `i` weighs `w[i]` and goes to a shop `p[i]` minutes from the gate.
- The sacks **must leave in queue order**.
- The cart holds a total weight of at most `C`.
- One trip: load some next sacks, walk to the farthest of their shops dropping sacks on the way, and walk back. So **a trip takes twice the largest `p` among its sacks**.

**Find the smallest `C` with which all sacks are delivered in at most `T` minutes.** If no capacity is enough, the answer is `-1`.

Write the function `smallestCart(n, T, w, p)` (in Python and C: `smallest_cart`) that returns it.

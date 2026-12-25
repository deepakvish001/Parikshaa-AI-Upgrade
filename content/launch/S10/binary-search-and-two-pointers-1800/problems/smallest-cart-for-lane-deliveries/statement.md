A porter stands at the gate of a long lane with `n` sacks in a queue. Sack `i` weighs `w[i]` and belongs to a shop `p[i]` minutes from the gate. The sacks **must leave in queue order**.

He uses a cart that holds a total weight of at most `C`. For one trip he loads some next sacks of the queue, walks to the farthest of their shops, dropping sacks on the way, and walks back. So **a trip takes twice the largest `p` among its sacks**.

**Find the smallest capacity `C` with which all sacks can be delivered in at most `T` minutes.** If no capacity is enough, the answer is `-1`.

Write the function `smallestCart(n, T, w, p)` (in Python and C: `smallest_cart`) that returns it.

An airport has one passport desk with one officer. `n` travellers are listed in the order they reach the desk. Traveller `i` arrives at minute `a_i` and needs `b_i` minutes at the desk. Arrival minutes never go down along the list.

The officer serves them one at a time, in list order. He starts a traveller as soon as the traveller has arrived and the earlier ones are done.

The chief wants to study every **group of neighbours** in the list: travellers `l, l+1, ..., r`. For each group, imagine that **only these travellers come**, at their own minutes, and note the minute at which the officer finishes the last one.

**Find the sum of these finishing minutes over all groups with `1 ≤ l ≤ r ≤ n`, modulo `1000000007`.**

Write the function `finishSum(arrive, need)` (in Python and C: `finish_sum`).

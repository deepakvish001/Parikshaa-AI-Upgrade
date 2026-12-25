The mandi has `n` porters. Porter `i` can lift `a[i]` kg and belongs to gang `g[i]`.

A heavy load needs two porters **from different gangs**. The gap of such a pair is `|a[i] − a[j]|`. Write down the gap of every allowed pair (each pair of porters once, equal gaps repeated) and sort the list from small to large.

**Find the `k`-th number of this list.** If the list has fewer than `k` numbers, the answer is `-1`.

Write the function `kthGap(n, k, a, g)` (in Python and C: `kth_gap`) that returns it.

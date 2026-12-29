For each query, cut off one station with everything beyond it, and find how deep the tree still goes. Station `1` is the root. From each station at most two lines continue, a **left** one and a **right** one, so the stations form a binary tree. One **hop** is the track between a station and the next.

A query closes the track that reaches station `x`. Then station `x` and every station beyond it are cut off.

**For each query, find the largest number of hops from station `1` to a station that is not cut off.** Every query is separate: the next one starts with all lines open.

Write the function `closedHeights(n, left, right, queries)` (in Python and C: `closed_heights`) that returns one number for each query.

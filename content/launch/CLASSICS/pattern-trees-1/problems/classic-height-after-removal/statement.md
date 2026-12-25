A railway has a main station, number `1`. Track goes only away from it: from each station at most two lines continue, a **left** one and a **right** one, each to the next station. So the stations form a binary tree. One **hop** is the track between a station and the next.

On some nights the track that reaches station `x` is closed. Then station `x` and every station beyond it are cut off. The controller wants to know how far trains can still go.

**For each night, find the largest number of hops from station `1` to a station that is not cut off.** Every night is separate: the next night starts with all lines open.

Write the function `closedHeights(n, left, right, queries)` (in Python and C: `closed_heights`) that returns one number for each query.

Water reaches a mango orchard through `n` canal gates. The gates form a tree: gate `1` is at the river, and every other gate `i` gets its water from gate `parent[i]`.

The farmer at gate `i` wishes that it opens at minute `wish[i]`. But water needs time to flow, and it must not stand still for long. So gate `i` has to open at least `low[i]` and at most `high[i]` minutes after gate `parent[i]`. Opening a gate one minute earlier or later than its wish makes one complaint; ten minutes make ten complaints.

**Choose an integer opening minute for every gate so that all the limits hold and the total number of complaints is the smallest.** Minutes are counted from sunrise, and a minute may be negative.

Write the function `leastShift(n, wish, parent, low, high)` (in Python and C: `least_shift`) that returns this number.

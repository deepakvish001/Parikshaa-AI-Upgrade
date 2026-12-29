**Choose an integer opening minute for every gate so that all limits hold and the total number of complaints is smallest.** `n` canal gates form a tree: gate `1` is at the river, and gate `i` is fed by `parent[i]`.

Gate `i` must open at least `low[i]` and at most `high[i]` minutes after gate `parent[i]`.

Its farmer wishes for minute `wish[i]`. Each minute earlier or later than the wish is one complaint.

Minutes are counted from sunrise and may be negative.

Write `leastShift(n, wish, parent, low, high)` (in Python and C: `least_shift`) that returns this number.

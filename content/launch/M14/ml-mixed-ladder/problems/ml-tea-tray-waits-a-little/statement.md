At a railway office one boy carries tea from the counter. Orders come in at the seconds `arrive`, one cup each. His tray holds `cups` cups, and a trip there and back takes `trip` seconds.

Whenever the boy is at the counter and at least one cup is waiting, he leaves at the first moment when

- `cups` cups are waiting, **or**
- the oldest waiting cup has waited `patience` seconds or more.

He takes the oldest waiting cups, as many as the tray holds. An order that comes in at the very second he leaves is already waiting and may go along. If he leaves at second $s$, he is back at second $s + \text{trip}$ and may leave again in that same second. He starts at the counter at second 0. The waiting time of a cup is the second it leaves minus the second it was ordered.

**Write `tray_report(arrive, cups, patience, trip)`.** `arrive` is a 1-D integer array in rising order (equal values are possible). Return three numbers:

1. the 50th percentile of the waiting times,
2. the 95th percentile,
3. the average fill of the trays: cups on the tray divided by `cups`, averaged over all trips.

The $p$-th percentile of $n$ waiting times is the one at place $\lceil p \cdot n / 100 \rceil$ when they stand in rising order, counting from 1. There is no averaging between two of them. Do not change the input.

The program around your function reads the cases and prints the results.

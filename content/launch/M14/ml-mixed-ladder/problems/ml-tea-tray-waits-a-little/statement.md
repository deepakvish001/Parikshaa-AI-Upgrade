Simulate a tea boy who batches orders, and report waiting-time percentiles and tray fill.

**Write `tray_report(arrive, cups, patience, trip)`.** `arrive` is a 1-D integer array in rising order (equal values possible): one cup each. The tray holds `cups`; a round trip takes `trip` seconds. The boy starts at the counter at second 0.

Whenever he is at the counter and a cup is waiting, he leaves at the first moment when

- `cups` cups are waiting, **or**
- the oldest waiting cup has waited `patience` seconds or more.

He takes the oldest waiting cups, up to the tray's size. An order arriving at the very second he leaves may go along. Leaving at $s$, he is back at $s + \text{trip}$ and may leave again that same second. A cup's wait = leaving second − order second.

**Return three numbers:**

1. the 50th percentile of waits,
2. the 95th percentile,
3. the average tray fill (cups on tray / `cups`, over all trips).

The $p$-th percentile of $n$ waits is the one at place $\lceil p \cdot n / 100 \rceil$ in rising order (from 1), no averaging. Do not change the input.

Turn each entry's time and date into points on a circle, so that nearby moments get nearby numbers. As plain numbers, 23:50 is minute 1430 and 00:10 is minute 10, but only 20 minutes lie between them. In the same way 31 December stands next to 1 January.

If a part $f$ of the round is over ($0 \le f < 1$), the point is

$$\left( \sin(2 \pi f), \; \cos(2 \pi f) \right)$$

with the angle in radians.

- For the **time**, $f$ is the part of the day that is over. A day has 1440 minutes, and at 00:00 nothing is over.
- For the **date**, $f$ is the part of the year that is over: the whole days **before** this date in its year, divided by the days of that year. On 1 January nothing is over. The time of day does not count here.

A year has 366 days, with a 29 February, if it can be divided by 4 but not by 100, or if it can be divided by 400. Every other year has 365 days.

**Write `gate_features(stamps, gate)`.** `stamps` is a 2-D array of whole numbers with one row per entry and the columns year, month, day, hour, minute. `gate` is a minute of the day from 0 to 1439, when the gate closes.

**Return a 2-D float array** with five columns per entry: sine and cosine of the time, sine and cosine of the date, and the **gap**: how many minutes lie between the entry's time and `gate` on the daily circle, going the shorter way round. Dates play no part in the gap. Do not change `stamps`.

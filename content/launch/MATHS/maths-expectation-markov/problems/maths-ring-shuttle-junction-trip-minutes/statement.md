A ring has `n` stations: after station `i` comes `i + 1`, and after station `n` comes station `1`. Exactly `k` stations are **junctions**, numbered `j[1] < j[2] < ... < j[k]`. Each minute a rider at station `i` does one of three things:

- with probability `a[i]` percent rides to the next station on the ring;
- with probability `b[i]` percent takes the link line to junction number `h[i]`, that is, station `j[h[i]]`;
- otherwise gets off, and the ride is over.

Each of these takes exactly one minute, also the last one.

**For each junction, find the expected number of minutes until the ride is over, for a rider starting there.** Expected means the probability-weighted average. Each value is a fraction `p/q`; give `p * q^(-1)` modulo `998244353`, where `q^(-1)` gives `1` when multiplied by `q`.

Write the function `rideMinutes(n, junctions, a, b, h)` (in Python and C: `ride_minutes`) that returns the `k` values.

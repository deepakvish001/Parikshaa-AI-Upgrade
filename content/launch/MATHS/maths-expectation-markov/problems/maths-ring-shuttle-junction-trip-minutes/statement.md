A hospital shuttle train runs on a ring of `n` stations. After station `i` comes station `i + 1`, and after station `n` comes station `1`. Exactly `k` of the stations are **junctions**, with numbers `j[1] < j[2] < ... < j[k]`.

Each minute, a patient at station `i` does one of three things:

- with probability `a[i]` percent rides to the next station on the ring;
- with probability `b[i]` percent takes the link line to junction number `h[i]`, that is, to station `j[h[i]]`;
- otherwise gets off, and the ride is over.

Each of these takes exactly one minute, also the last one.

**For each junction, find the expected number of minutes until the ride is over, for a patient who starts there.** The expected number is the average over all the ways the ride can go, weighted by their probabilities.

Each value is a fraction `p/q`. Give `p * q^(-1)` modulo `998244353`, where `q^(-1)` gives `1` when multiplied by `q`.

Write the function `rideMinutes(n, junctions, a, b, h)` (in Python and C: `ride_minutes`) that returns the `k` values.

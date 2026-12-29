Shared jeeps run on one road with stops numbered `0` to `L`. You are given the bookings; find the busiest part of the road.

The road between stop `s` and stop `s + 1` is **stretch** `s`, so the stretches are `0` to `L - 1`. A booking is three numbers `c a b`: a group of `c` passengers gets on at stop `a` and gets off at stop `b`. So the group rides stretches `a` to `b - 1`. At every stop, passengers get off **before** new ones get on: a group leaving at stop `5` and one boarding at stop `5` are never in the jeep together.

**Print the largest number of passengers on any one stretch, the first stretch with that many passengers, and how many stretches have exactly that many.**

Write the function `peakLoad(groups, L)` (in Python and C: `peak_load`) that returns these three numbers. There are up to `4 · 10^4` groups of up to `10^5` passengers, so the load can pass `2^31`: use 64-bit integers. Adding a group to every stretch it rides, one stretch at a time, is too slow.

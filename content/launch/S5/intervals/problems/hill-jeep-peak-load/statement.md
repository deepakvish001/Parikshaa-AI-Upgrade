In the hills near Nainital, shared jeeps run on one long road with stops numbered `0` to `L`. The road between stop `s` and stop `s + 1` is called **stretch** `s`, so the stretches are `0` to `L - 1`.

Bisht ji takes bookings for one trip. A booking is three numbers `c a b`: a group of `c` passengers gets on at stop `a` and gets off at stop `b`. So the group is in the jeep on stretches `a` to `b - 1`. At every stop, the passengers who get off leave **before** new passengers get on. A group that gets off at stop `5` and a group that gets on at stop `5` are never in the jeep together.

Bisht ji must send a vehicle big enough for the busiest stretch. **Print the largest number of passengers on any one stretch, the first stretch with that many passengers, and how many stretches have exactly that many passengers.**

Write the function `peakLoad(groups, L)` (in Python and C: `peak_load`) that returns these three numbers. There are up to `4 · 10^4` groups of up to `10^5` passengers, so the load can pass `2^31`: use 64-bit integers. Adding a group to every stretch it rides, one stretch at a time, is too slow.

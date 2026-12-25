A delivery company tests its new parcel box on the city map. There are `n` junctions and `m` one-way lanes. A rider can use a lane only from `u` to `v`. Some lanes have a ramp: every time the bike goes over such a lane, the box turns upside down. Other lanes leave the box as it is.

A test ride starts at a junction with the box upright, follows lanes, and ends at the same junction. It may use a junction or a lane many times.

**For every junction, decide whether some test ride from it brings the box back upside down.**

Write the function `flipJunctions(n, lanes)` (in Python and C: `flip_junctions`) that returns a string of `n` characters. Character `i` is `1` if junction `i` has such a ride, otherwise `0`.

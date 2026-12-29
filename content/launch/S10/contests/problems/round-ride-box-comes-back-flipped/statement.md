For every junction, decide whether a round trip from it can bring a box back upside down.

- There are `n` junctions and `m` one-way lanes; a lane can be used only from `u` to `v`.
- Some lanes have a ramp: every pass over one turns the box upside down. Others leave it as it is.
- A ride starts at a junction with the box upright, follows lanes and ends at the same junction. Junctions and lanes may repeat.

**For every junction, decide whether some ride from it brings the box back upside down.**

Write the function `flipJunctions(n, lanes)` (in Python and C: `flip_junctions`) that returns a string of `n` characters. Character `i` is `1` if junction `i` has such a ride, otherwise `0`.

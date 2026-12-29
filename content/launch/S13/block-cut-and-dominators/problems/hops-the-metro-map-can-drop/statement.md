**Find the largest number of arrows that can be dropped from a one-way metro map.**

- There are `n` stations on `k` lines. Every station lies on exactly one line.
- A line goes through its stations in the given order, so there is a **hop** from each station of a line to the next one on that line.
- There are also `m` one-way walkways. Each is a hop from one station to another, on the same line or a different one.
- All hops of the lines and all walkways are different. If you leave a station, no way brings you back to it.
- The map shows one arrow for each hop, of lines and of walkways, and any of these may be dropped.
- For every two stations `x` and `y`: if you could go from `x` to `y` along the arrows before, you still can on the new map.

Write the function `spareHops(n, lines, walkways)` (in Python and C: `spare_hops`) that returns this number.

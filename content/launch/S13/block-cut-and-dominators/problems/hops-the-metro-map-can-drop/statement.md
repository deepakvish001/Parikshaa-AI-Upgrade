A one-way metro has `n` stations on `k` lines. Every station lies on exactly one line. A train of a line goes through its stations in the given order, so there is a **hop** from each station of a line to the next one on that line.

There are also `m` one-way walkways. Each walkway is a hop from one station to another one, on the same line or on a different one. All hops of the lines and all walkways are different from each other. If you leave a station, no way brings you back to it.

The printed map shows one arrow for each hop, and it is too crowded. The office wants to drop arrows, of lines or of walkways. For every two stations `x` and `y` this must stay true: if you could go from `x` to `y` along the arrows before, you still can on the new map.

**Find the largest number of arrows that can be dropped.**

Write the function `spareHops(n, lines, walkways)` (in Python and C: `spare_hops`) that returns this number.

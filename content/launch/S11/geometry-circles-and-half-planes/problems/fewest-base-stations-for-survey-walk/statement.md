`n` pegs are fixed one after another; peg `i` is at `(x_i, y_i)`. A radio station has range `R`.

A station can be placed at **any point of the plane**. It serves a peg if their distance is at most `R`. Every station must serve a **consecutive** group of pegs, such as pegs 4, 5 and 6, and every peg belongs to exactly one group.

**Find the smallest number of stations needed.**

Write the function `fewestStations(R, pegs)` (in Python and C: `fewest_stations`) that returns this number.

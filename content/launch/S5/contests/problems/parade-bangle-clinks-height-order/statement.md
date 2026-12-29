Sort a line of dancers by height using neighbour swaps, at the smallest total cost.

`n` dancers stand in a line. Dancer `i` has height `h[i]` and wears `b[i]` bangles. The line must go from shortest at the front to tallest at the back, and the only move is that **two neighbours exchange places**.

When two neighbours pass, every bangle of one clinks once against every bangle of the other: `3` passing `5` makes `15` clinks. Dancers of equal height may stand in any order among themselves.

**Return the smallest total number of clinks needed.**

Write the function `totalClinks` with arrays `h` and `b`.

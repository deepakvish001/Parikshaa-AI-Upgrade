`n` dancers stand in a line for the college fest parade. Dancer `i` from the front has height `h[i]` and wears `b[i]` bangles.

The line must go from shortest at the front to tallest at the back. The only allowed move is that **two neighbours exchange places**.

When two neighbours pass each other, every bangle of one clinks once against every bangle of the other. So a dancer with `3` bangles passing one with `5` makes `15` clinks.

Dancers of equal height may stand in any order among themselves.

**Find the smallest total number of clinks needed to get the line into height order.**

Write the function `totalClinks`. It gets the arrays `h` and `b` and returns this total.

Rangers noted the height of a river at an elephant crossing for `n` days: `h[i]` centimetres on day `i`.

A stretch of days in a row is **steady** if the highest reading in it minus the lowest reading in it is at most `d`. A single day is always steady.

A guide will ask `q` questions. In each question he can only visit between day `l` and day `r`. **For each question, find the number of days in the longest steady stretch that lies fully inside days `l` to `r`.**

Write the function `steadyStretch(n, d, h, q, l, r)` (in Python and C: `steady_stretch`) that returns the answers in order.

Answer range questions about the longest steady run of days.

The height of a river was noted for `n` days: `h[i]` centimetres on day `i`. A stretch of days in a row is **steady** if its highest reading minus its lowest reading is at most `d`. A single day is always steady.

You get `q` questions, each with days `l` and `r`. **For each, find the number of days in the longest steady stretch that lies fully inside days `l` to `r`.**

Write the function `steadyStretch(n, d, h, q, l, r)` (in Python and C: `steady_stretch`) that returns the answers in order.

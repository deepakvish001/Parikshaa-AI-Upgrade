For each shift, find the most minutes that one single power cut shares with it.

There are `n` cuts. Cut `i` lasts from minute `s_i` to minute `e_i`, so its length is `e_i - s_i`. Cuts may overlap each other.

A shift runs from minute `l` to minute `r`. A cut shares `min(e_i, r) - max(s_i, l)` minutes with it, when that is positive.

**Return the largest number of minutes shared by one single cut**, or `0` if no cut shares any time. Do not add different cuts together.

Write the function `worstCuts(starts, ends, ls, rs)` (in Python and C: `worst_cuts`) that returns one number for each shift.

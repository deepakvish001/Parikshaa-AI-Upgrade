A workshop knows `n` power cuts. Cut `i` lasts from minute `s_i` to minute `e_i`, so its length is `e_i - s_i`. Cuts may overlap each other.

A worker's shift runs from minute `l` to minute `r`. A cut **hurts** the shift only for the minutes they share: `min(e_i, r) - max(s_i, l)`, when that is positive.

**For each shift, find the largest number of minutes that one single cut shares with it.** If no cut shares any time with it, the answer is `0`. Do not add different cuts together.

Write the function `worstCuts(starts, ends, ls, rs)` (in Python and C: `worst_cuts`) that returns one number for each shift.

`n` students share one washing machine, in line order `1, 2, …, n` at minute 0. Each turn lasts at most `s` minutes. Student `i` needs `p_i` minutes in total. If not done after a turn, she goes to the back; if she finishes during a turn, she leaves and the next starts at that very minute. Changing over takes no time.

**For every student, print the minute at which her washing is finished.**

`s` and `p_i` go up to `10^9`, so there can be about `2 · 10^12` turns, too many to play one by one. Write the function `finishTimes(p, s)` (in Python and C: `finish_times`). Use a queue, and skip ahead over rounds in which nobody finishes. Times can pass `2^31`: use 64-bit integers.

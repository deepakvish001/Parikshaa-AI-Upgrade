The girls' hostel in Bhubaneswar has one washing machine and a long Sunday queue. To be fair, the warden made a rule: each turn lasts at most `s` minutes. A student whose washing is not done after her turn goes to the back of the line and waits for her next turn. A student whose washing finishes during a turn leaves at once, and the next student starts at that very minute.

There are `n` students, standing in line in the order `1, 2, …, n` at minute 0. Student `i` needs `p_i` minutes of washing in total. Changing over between students takes no time.

**For every student, print the minute at which her washing is finished.**

The numbers are big: `s` and `p_i` go up to `10^9`, so there can be about `2 · 10^12` turns, far too many to play one by one. Write the function `finishTimes(p, s)` (in Python and C: `finish_times`) that returns the finish minute of every student. Use a queue, and skip ahead over rounds in which nobody finishes. Finish times can pass `2^31`: use 64-bit integers.

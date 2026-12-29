**Find the smallest number of disturbed students, and the earliest start minute that gives it.** Write the function `quietWindow(n, T, d, l, r)` (in Python and C: `quiet_window`) that returns both.

A day has `T` minutes, numbered `0` to `T-1`. A repair takes `d` minutes in a row: from start `s` it covers `s, s+1, ..., s+d-1`, all inside the day. There are `n` students, and student `i` is online every minute from `l_i` to `r_i`, both included. A student is **disturbed** if the repair covers **at least one** of those minutes.

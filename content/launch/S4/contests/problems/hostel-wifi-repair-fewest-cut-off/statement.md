The hostel router needs a repair. A day has `T` minutes, numbered `0` to `T-1`. The repair takes `d` minutes in a row, so it starts at some minute `s` and covers the minutes `s, s+1, ..., s+d-1`. All of them must be inside the day.

There are `n` students. Student `i` is online in every minute from `l_i` to `r_i`, both included. A student is **disturbed** if the repair covers **at least one** of those minutes.

**Find the smallest number of disturbed students, and the earliest start minute that gives it.**

Write the function `quietWindow(n, T, d, l, r)` (in Python and C: `quiet_window`) that returns the number of students and the start minute.

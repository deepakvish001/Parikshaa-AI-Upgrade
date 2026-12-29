There are `n` rooms, with the front desk in room `1`, and `m` two-way tubes. Tube `u v l r` joins rooms `u` and `v` from minute `l` up to minute `r`, so it works for `r - l` minutes. The day runs from minute `0` to minute `T`.

**For every room, find for how many minutes of the day it can reach the desk.** At a moment a room can reach the desk if working tubes lead from it to room `1`, directly or through other rooms. Room `1` can reach the desk all day.

Write the function `deskMinutes(n, T, tubes)` (in Python and C: `desk_minutes`) that returns the `n` totals.

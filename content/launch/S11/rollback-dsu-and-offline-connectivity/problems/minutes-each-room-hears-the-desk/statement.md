A town record room has `n` rooms. The front desk is in room `1`. There are `m` pneumatic message tubes, and each works only for a part of the day. Tube `u v l r` joins rooms `u` and `v`, both ways, from minute `l` up to minute `r`. It works for `r - l` minutes. The day runs from minute `0` to minute `T`.

At any moment a room can reach the desk if working tubes lead from it to room `1`, directly or through other rooms.

**For every room, find for how many minutes of the day it can reach the desk.** Room `1` can reach the desk all day.

Write the function `deskMinutes(n, T, tubes)` (in Python and C: `desk_minutes`) that returns the `n` totals.

For each student, find when their food is ready, or `-1` if they see a long line and leave.

One counter serves one student at a time, in joining order. `n` students arrive one after another. Student `i` comes at minute `t[i]`, needs `d[i]` minutes and has a limit `p[i]`.

On arriving, the student counts everyone at the counter: the one being served and all waiting. If this is **more than** `p[i]`, they walk away for good. Otherwise they join the end of the line.

A student whose food is ready at minute `m` leaves at minute `m`, so one arriving at minute `m` does not count them. When the counter is free, the next starts at once.

**Return the ready minute of every student in order, or `-1` for those who walk away.**

Write the function `foodMinutes` with the arrays `t`, `d` and `p`.

The canteen has one counter. It serves one student at a time, in the order in which they joined the line.

`n` students reach the canteen one after another. Student `i` comes at minute `t[i]`, needs `d[i]` minutes at the counter and has a limit `p[i]`.

On arriving, the student counts everyone at the counter: the one being served and all who are waiting. If this count is **more than** `p[i]`, the student walks away and never comes back. Otherwise the student joins the end of the line.

A student whose food is ready at minute `m` leaves the counter at minute `m`. So a student arriving at minute `m` does not count them. When the counter is free, the next student starts at once.

**For every student, find the minute at which their food is ready, or `-1` if they walk away.**

Write the function `foodMinutes`. It gets the arrays `t`, `d` and `p` and returns the answer for each student in order.

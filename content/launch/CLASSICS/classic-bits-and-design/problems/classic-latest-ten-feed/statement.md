A hostel has an app for short notices. It has `n` students, numbered `1` to `n`. At the start nobody follows anybody and there are no notices. Notices are numbered `1, 2, 3, ...` in the order they are posted, across the whole hostel.

**Handle the events in order, and answer every look at the screen.**
- `1 a`: student `a` posts a new notice.
- `2 a b`: `a` follows `b`. Nothing changes if `a` already follows `b`, or if `a = b`.
- `3 a b`: `a` stops following `b`. Nothing changes if `a` does not follow `b`.
- `4 a`: `a` looks at the screen. Print the numbers of the **10 newest notices** posted by `a` or by the students `a` follows **now**, newest first. Print all of them if there are fewer than 10, and `-1` if there is none.

Following someone shows their old notices too, and unfollowing hides all of them.

Write the function `feed(n, events)` that returns one list for each look.

A school gives the bell duty to its `n` monitors in turn: monitor `1`, then `2`, ..., then `n`, then `1` again. Days are numbered `1, 2, 3, ...`. Day `1` falls on weekday `w`, where Monday is `1`, Tuesday is `2`, ..., Sunday is `7`. Weekdays repeat every 7 days.

The school is closed on every Sunday: nobody gets the duty, and the turn does **not** move forward. Every other day is a working day, and exactly one monitor does the duty. Monitor `1` does it on the first working day.

**For each asked day, find the monitor on duty, or `0` if that day is a Sunday.**

Write the function `dutyStudents(n, w, days)` (in Python and C: `duty_students`) that returns one number for each asked day.

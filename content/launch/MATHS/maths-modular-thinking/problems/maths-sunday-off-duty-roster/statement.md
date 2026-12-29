`n` monitors take duty in turn: `1`, then `2`, ..., then `n`, then `1` again. Days are numbered `1, 2, 3, ...`, and day `1` is weekday `w` (Monday `1`, Tuesday `2`, ..., Sunday `7`).

**For each asked day, find the monitor on duty, or `0` if that day is a Sunday.**

- Weekdays repeat every 7 days.
- On Sunday nobody gets duty and the turn does **not** move forward.
- Every other day is a working day with exactly one monitor. Monitor `1` takes the first working day.

Write the function `dutyStudents(n, w, days)` (in Python and C: `duty_students`) that returns one number for each asked day.

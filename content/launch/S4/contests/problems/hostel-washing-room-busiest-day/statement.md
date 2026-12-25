The hostel has one washing room. The term has `D` days, numbered `1` to `D`, and `n` students use the room.

Student `i` washes clothes every `a[i]` days: on day `a[i]`, day `2·a[i]`, day `3·a[i]`, and so on, up to day `D`.

The warden wants to keep extra buckets ready on the most crowded day.

**Find the day on which the most students wash, and how many students wash on that day.** If several days are equally crowded, take the earliest one.

Write the function `busiestDay(D, a)` (in Python and C: `busiest_day`) that returns the day and the number of students.

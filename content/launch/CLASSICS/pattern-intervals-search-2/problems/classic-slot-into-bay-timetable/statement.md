Add one booking to a timetable of busy slots, merging whatever it overlaps. A slot `[a, b]` is busy from minute `a` to minute `b`, both included. The `n` slots are listed from early to late, and no two of them share a minute.

The new booking is `[s, e]`. All slots that share at least one minute with it, directly or through the merged block, become one single slot together with it. The merged slot starts at the earliest start and ends at the latest end among them. Sharing only an end minute counts: `[2, 5]` and `[5, 9]` become `[2, 9]`. But `[2, 5]` and `[6, 9]` stay apart.

**Return the new timetable, from early to late.**

Write the function `addBooking(slots, s, e)` (in Python: `add_booking`). In C the starts and ends come as two arrays; write the new timetable into two output arrays and return its length.

For every duty, find the duty that starts soonest once it has ended. There are `n` duties, numbered `1` to `n` in the order of the duty book, which is not sorted by time. Duty `i` starts at minute `starts[i]` and ends at minute `ends[i]`. No two duties start at the same minute.

After duty `i`, a driver can take a duty that starts at minute `ends[i]` or later. Among these, pick the one that starts earliest.

**For every duty, give the number of that next duty, or `-1` if there is none.**

A duty that ends at the same minute it starts may be its own next duty, because it starts at its end.

Write the function `nextDuty(starts, ends)` (in Python and C: `next_duty`) that returns the `n` answers in the order of the duty book. In C write them into the array `answer`.

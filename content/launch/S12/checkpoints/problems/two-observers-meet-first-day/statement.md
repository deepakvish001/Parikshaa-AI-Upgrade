A district has `n` polling offices. A standing order at office `i` sends an observer on to office `nxt[i]`, which may be `i` itself. An observer moves once a day.

You get `q` separate questions. In each, on day `0` one observer starts at office `s` and another at office `t`, and both follow the orders forever.

**For each question, find the first day on which the two observers are at the same office at the same time.** Print `-1` if that never happens. Passing the same office on different days does not count.

Write the function `firstMeeting(nxt, queries)` (in Python and C: `first_meeting`) that returns one day per question.

**For each of `q` questions, find the first day on which two observers are at the same office at the same time.** Print `-1` if that never happens.

- There are `n` offices. From office `i` an observer moves on to office `nxt[i]`, which may be `i` itself.
- An observer moves once a day, forever.
- In each question, on day `0` one observer starts at office `s` and another at office `t`.
- Passing the same office on different days does not count.

Write the function `firstMeeting(nxt, queries)` (in Python and C: `first_meeting`) that returns one day per question.

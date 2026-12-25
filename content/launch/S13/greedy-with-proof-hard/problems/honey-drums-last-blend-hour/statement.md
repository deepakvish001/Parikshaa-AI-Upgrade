A honey cooperative in Coorg has a plan of drums. The drum with ready hour `a` can be used from hour `a` on.

In the end, all honey must be in **one** drum. For this the cooperative has blending tables, as many as it wants:

- One blend takes at least 2 and at most `k` drums. It can start when all of them are ready.
- It takes exactly 1 hour and gives one new drum, which is ready at the end of that hour.
- Every drum is used in at most one blend, and different tables can work at the same time.

The plan changes `q` times. A change adds a drum with ready hour `a`, or takes one drum with ready hour `a` out of the plan. The plan is empty at first, and after every change it has at least one drum.

**After every change, find the smallest hour by which all honey of the plan can be in one ready drum.** No blending is really done between the changes: every answer is about the whole plan at that moment.

Write the function `finishHours(k, type, hour)` (in Python and C: `finish_hours`) that returns the `q` answers.

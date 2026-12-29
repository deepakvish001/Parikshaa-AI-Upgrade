**After every change to a set of drums, find the smallest hour by which all their honey can be in one ready drum.** The drum with ready hour `a` can be used from hour `a` on. There are as many blending tables as wanted.

- One blend takes at least 2 and at most `k` drums, and can start when all of them are ready.
- It takes exactly 1 hour and gives one new drum, ready at the end of that hour.
- Every drum is used in at most one blend, and tables work at the same time.

There are `q` changes. Each adds a drum with ready hour `a`, or takes one such drum out. The set is empty at first and has at least one drum after every change. No blending really happens between changes: every answer is about the whole set at that moment.

Write `finishHours(k, type, hour)` (in Python and C: `finish_hours`) that returns the `q` answers.

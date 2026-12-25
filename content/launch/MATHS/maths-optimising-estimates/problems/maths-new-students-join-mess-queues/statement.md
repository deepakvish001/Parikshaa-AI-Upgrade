A hostel mess has `n` serving counters. Counter `i` already has `a[i]` students in its queue, and its queue space holds at most `c[i]` students.

`k` more students arrive one after another. Each one joins the end of some queue that still has space. A student's **turn number** is the length of that queue right after joining: joining a queue of 4 students gives turn number 5. Nobody leaves while they arrive.

**Choose the queues so that the sum of the turn numbers of the `k` new students is as small as possible, and find that sum.** If the queues do not have space for all `k` students, the answer is `-1`.

Write the function `totalTurns(n, k, a, c)` (in Python and C: `total_turns`) that returns the sum or `-1`.

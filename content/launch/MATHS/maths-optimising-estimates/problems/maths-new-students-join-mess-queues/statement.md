There are `n` counters. Counter `i` already has `a[i]` students in its queue, and the queue holds at most `c[i]`. `k` more students arrive one after another, each joining the end of a queue that still has space. A student's **turn number** is the queue's length right after joining: joining a queue of 4 gives turn number 5. Nobody leaves.

**Find the smallest possible sum of the turn numbers of the `k` new students**, or `-1` if the queues do not have space for all of them.

Write the function `totalTurns(n, k, a, c)` (in Python and C: `total_turns`) that returns the sum or `-1`.

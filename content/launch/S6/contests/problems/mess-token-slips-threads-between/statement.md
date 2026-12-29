**For each of `q` questions, find the number of threads on the way from slip `a` to slip `b`.**

Slips with `n` different token numbers are pinned on a board one by one, in the order given. The first slip goes at the top. For every later slip, start at the top slip:

- if the new number is **smaller** than the number on the slip, go to the slip hanging on its **left**; otherwise to the one on its **right**;
- repeat until there is no slip on that side. Pin the new slip there and tie it with one thread to the slip above.

All slips are pinned before the questions. The way between two slips may go up and down, and uses no thread twice.

Write `threadSteps(n, order, a, b)` (in Python and C: `thread_steps`) that returns the `q` answers in order.

The mess manager pins token slips on a big board, one slip for each student, in the order the students arrive. All `n` token numbers are different.

The first slip goes at the top. For every later slip, the manager starts at the top slip and walks down:

- if the new number is **smaller** than the number on the slip, he goes to the slip hanging on its **left**; otherwise to the one on its **right**;
- he repeats this until there is no slip on that side. There he pins the new slip and ties it with one thread to the slip above.

All slips are pinned first. Then come `q` questions, each with two token numbers `a` and `b` that are on the board. **For each question, find the number of threads on the way from slip `a` to slip `b`.** The way may go up and down, and uses no thread twice.

Write the function `threadSteps(n, order, a, b)` (in Python and C: `thread_steps`) that returns the `q` answers in order.

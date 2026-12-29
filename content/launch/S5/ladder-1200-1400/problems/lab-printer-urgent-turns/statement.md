`n` print jobs wait in a line. The job at place `0` is at the front, and job `i` has **urgency** `u[i]` (a bigger number is more urgent).

Again and again, take the front job:

- if some job **still in the line** has a **strictly higher** urgency, the front job goes to the **back**;
- otherwise it is printed and leaves the line.

Each print is one **turn**: the first printed job has turn `1`, the next `2`, and so on. Moving a job to the back is not a turn. Jobs with equal urgency do not push each other back.

**For every job, print the turn at which it is printed.**

Write the function `printTurns(u)` (in Python and C: `print_turns`). There can be `10^5` jobs, and moving the line job by job can take about `5 · 10^9` moves, which is too slow.

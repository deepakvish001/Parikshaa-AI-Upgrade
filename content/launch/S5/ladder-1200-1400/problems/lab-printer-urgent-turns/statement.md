The computer lab of an engineering college in Pune has one old printer. Before the project deadline, `n` print jobs wait in a line. The job at place `0` is at the front, and job `i` has an **urgency** `u[i]`: a bigger number is more urgent.

Joshi sir, the lab assistant, follows one rule. He takes the job at the front of the line:

- if some job **still waiting in the line** has a **strictly higher** urgency, the front job goes to the **back** of the line;
- otherwise he prints it, and it leaves the line.

Each print is one **turn**: the first job printed is printed at turn `1`, the next at turn `2`, and so on. Moving a job to the back is not a turn.

**For every job, print the turn at which it is printed.**

Jobs with equal urgency do not push each other back. Write the function `printTurns(u)` (in Python and C: `print_turns`). There can be `10^5` jobs, and turning the line job by job can take about `5 · 10^9` moves, which is too slow.

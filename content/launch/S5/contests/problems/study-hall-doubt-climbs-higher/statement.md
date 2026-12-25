It is the night before the exam and `n` students sit in one long row of the hostel study hall, on seats `1` to `n`. The student on seat `i` scored `m[i]` marks in the mock test.

A student with a doubt asks the **nearest student with strictly higher marks**, to the left or to the right. Nearness is the difference of seat numbers. If one such student on each side is equally near, the one with **higher marks** is asked. If their marks are also equal, the **left** one is asked.

The student who is asked does not know the answer yet. They pass the doubt on **by the same rule**, using their own seat and marks. This goes on until it reaches a student who has nobody with higher marks. That student solves it.

**For every seat, find the seat of the student who finally solves its doubt.**

Write the function `doubtSolvers(n, m)` (in Python and C: `doubt_solvers`) that returns the `n` seat numbers. A student with nobody higher solves their own doubt.

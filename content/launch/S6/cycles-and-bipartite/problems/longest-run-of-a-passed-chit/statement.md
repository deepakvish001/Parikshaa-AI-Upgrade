**Find the longest run, and the smallest starting student who gives it.**

- There are `n` students, numbered 1 to `n`. Student `i` always hands a chit to student `to[i]`, who is never `i` itself.
- A chit is given to one student and passed on until it reaches a student who **has held it before**. There it stops.
- The **run** of the starting student is the number of different students who held the chit.

Write `longestChit(n, to)` (in Python and C: `longest_chit`) that returns the run and the student.

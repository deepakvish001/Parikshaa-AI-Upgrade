There are `n` students in a school corridor, numbered 1 to `n`. Student `i` always hands a chit to student `to[i]`, who is never `i` itself.

The class monitor gives a chit to one student. It is passed on until it reaches a student who **has held it before**, and there it stops. The **run** of the starting student is the number of different students who held the chit.

**Find the longest run, and the smallest starting student who gives it.**

Write the function `longestChit(n, to)` (in Python and C: `longest_chit`) that returns the run and the student.

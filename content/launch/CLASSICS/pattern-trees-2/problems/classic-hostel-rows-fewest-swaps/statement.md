Sort the values on every level of a binary tree with as few swaps as possible. There are `n` students, and student `1` is at the top. Each mentors at most two juniors, a **left** one and a **right** one. Every student has a different roll number.

A **row** is the set of all students at the same distance from the top, read from left to right. In one swap you pick two students of the same row and exchange their roll numbers. The chart itself does not change.

**Find the fewest swaps after which the roll numbers in every row increase from left to right.**

Write the function `fewestSwaps(n, roll, left, right)` (in Python and C: `fewest_swaps`) that returns this number.

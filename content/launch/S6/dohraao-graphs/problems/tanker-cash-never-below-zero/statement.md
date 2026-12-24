A tanker driver starts at village `1` with `c` rupees in her cash box. There are `n` villages and `m` one-way roads. Driving road `u v w` changes her cash by `w`: she earns by selling water (`w > 0`) or pays for diesel and tolls (`w < 0`).

The cash box may **never go below zero**: she cannot take a road if her cash after it would be negative. She may use villages and roads any number of times.

**Find the most cash she can have while standing in village `n`.** Print `-1` if she can never get there. Print `-2` if there is no limit: for every amount, she can reach village `n` with more.

Write the function `mostCash(n, c, roads)` (in Python and C: `most_cash`) that returns the answer.

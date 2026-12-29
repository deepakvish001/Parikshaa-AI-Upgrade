**Find the most cash a driver can have while standing in village `n`.** Print `-1` if she can never get there, and `-2` if there is no limit: for every amount, she can reach village `n` with more.

- She starts at village `1` with `c` rupees.
- There are `n` villages and `m` one-way roads. Driving road `u v w` changes her cash by `w`: she earns (`w > 0`) or pays (`w < 0`).
- Her cash may **never go below zero**: she cannot take a road if her cash after it would be negative.
- She may use villages and roads any number of times.

Write `mostCash(n, c, roads)` (in Python and C: `most_cash`) that returns the answer.

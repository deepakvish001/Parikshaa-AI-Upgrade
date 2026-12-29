Seat `n` people round a table so that the worst quarrel between two neighbours is as small as possible.

- Every pair `i`, `j` has a quarrel level `q[i][j]`.
- Each person has two neighbours. With only `2` people, they are simply neighbours of each other.
- The sum does not matter, only the single worst pair of neighbours.

**Print the smallest possible value of the largest quarrel level between neighbours.**

Write the function `calmestTable(n, q)` (in Python and C: `calmest_table`).

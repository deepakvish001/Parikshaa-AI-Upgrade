**`n` numbers stand in a circle; find how many moves remove all negatives, and the final numbers.** Child `i` holds `a_i`, which may be negative. Child `n` sits next to child `1`. The total sum is positive.

While some number is negative, one **move**:

- picks any child whose number `v` is negative;
- adds `v` to each of the two neighbours;
- changes the child's number from `v` to `-v`.

For example, neighbours `5, -2, 1` become `3, 2, -1`.

The process always stops, and the number of moves and final numbers are the same whatever children are picked.

Write `lastCircle(a)` (in Python and C: `last_circle`) that returns the number of moves and the final numbers of children `1, 2, ..., n`.

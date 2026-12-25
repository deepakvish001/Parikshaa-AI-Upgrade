`n` children of a chess club sit in a circle. Child `i` holds a card with the number `a_i`, which may be negative. Child `n` sits next to child `1`. The sum of all the numbers is positive.

The coach repeats this **move** as long as some card is negative:

- he picks any child whose number `v` is negative;
- he adds `v` to the number of each of the two neighbours;
- he changes the child's own number from `v` to `-v`.

For example, the neighbours `5, -2, 1` in this order become `3, 2, -1`.

One can prove that the coach always stops. Even more: both the number of moves and the final cards are the same whatever children he picks.

**Find the number of moves and the final cards of the children `1, 2, ..., n`.**

Write the function `lastCircle(a)` (in Python and C: `last_circle`) that returns the number of moves and the final numbers.

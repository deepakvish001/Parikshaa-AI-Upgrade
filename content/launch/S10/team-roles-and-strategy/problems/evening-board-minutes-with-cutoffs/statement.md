A trading team has one weighing scale and `n` lots. Lot `i` needs `d[i]` minutes and its weighing must end at minute `c[i]` or earlier. The scale starts at minute `0`, weighs one lot at a time and never splits a lot. All lots must be weighed.

In the evening the board adds up, over all lots, **the minute at which each lot was finished**. A smaller total is better for the team.

**Find the smallest total among the orders in which every lot meets its cut-off.** Print `-1` if there is no such order.

Write the function `leastBoard(d, c)` (in Python and C: `least_board`) that returns it.

There are `n` boxes of medals, and box `i` holds `a[i]` medals. Two captains take turns in a game; you move first.

In one turn a captain picks:

- one box with `x` medals,
- one prime number `q` that divides `x`,
- a power `q^e` (with `e ≥ 1`) that also divides `x`.

The box is left with `x / q^e` medals. A captain who cannot move loses.

**If you can force a win, find a winning first move: the box with the smallest number that has one, and in that box the winning move that leaves the fewest medals.** Print the box and the new number of medals. If you cannot force a win, print `0 0`.

Write the function `winningMove(n, a)` (in Python and C: `winning_move`).

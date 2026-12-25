After the district meet there are `n` boxes of spare medals. Box `i` holds `a[i]` medals. Two captains play a game, taking turns; you move first.

In one turn a captain picks one box with `x` medals, one prime number `q` that divides `x`, and a power `q^e` (with `e ≥ 1`) that also divides `x`. The box is left with `x / q^e` medals. A captain who cannot move loses.

**If you can force a win, find a winning first move: the box with the smallest number that has one, and in that box the winning move that leaves the fewest medals.** Print the box and the new number of medals. If you cannot force a win, print `0 0`.

Write the function `winningMove(n, a)` (in Python and C: `winning_move`).

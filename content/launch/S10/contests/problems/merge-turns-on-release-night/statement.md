On release night there are `n` branches. Branch `i` has `a[i]` commits waiting, and it lets one person merge at most `b[i]` commits in one turn.

Asha and Bharat take turns, and Asha starts. In a turn a player picks **one** branch that still has commits and merges at least `1` and at most `b[i]` of its commits (not more than are left). The player who cannot move loses, and both play in the best possible way.

A first move is a pair (branch, number of commits). It is **winning** if Asha wins after making it.

**Find the number of winning first moves.**

Write the function `winningMoves(a, b)` (in Python and C: `winning_moves`) that returns this number.

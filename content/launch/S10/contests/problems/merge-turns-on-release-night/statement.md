Count the first moves that let the first player win.

- There are `n` branches. Branch `i` has `a[i]` commits waiting and allows at most `b[i]` of them to be merged in one turn.
- Asha and Bharat take turns, and Asha starts.
- In a turn a player picks **one** branch that still has commits and merges at least `1` and at most `b[i]` of them (not more than are left).
- The player who cannot move loses. Both play as well as possible.

A first move is a pair (branch, number of commits). It is **winning** if Asha wins after making it.

**Find the number of winning first moves.**

Write the function `winningMoves(a, b)` (in Python and C: `winning_moves`) that returns this number.

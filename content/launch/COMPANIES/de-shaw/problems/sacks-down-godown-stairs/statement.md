Two loaders play a game on the stairs of a godown. The steps are numbered `0` to `n - 1`, and step `0` is the floor. Step `i` holds `a[i]` sacks.

They move in turns. In one turn a player picks a step `i` with `i ≥ k` and carries **one or more** of its sacks **exactly `k` steps down**, to step `i - k`. Sacks on steps below `k` can never move again. The player who cannot move **loses**.

Both play as well as possible, and you move first. A first move is **winning** if after it you are sure to win.

**How many winning first moves are there, and which one starts from the lowest step?** Two moves are different if they differ in the step or in the number of sacks.

Write the function `winningMoves(n, k, a)` (in Python and C: `winning_moves`) that returns the number of winning first moves, the lowest step of such a move and the number of sacks it carries.

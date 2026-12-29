Two players move sacks on stairs. **Count your winning first moves, and give the one from the lowest step.**

- Steps are numbered `0` to `n - 1`; step `0` is the floor. Step `i` holds `a[i]` sacks.
- Players take turns. In one turn a player picks a step `i` with `i ≥ k` and carries **one or more** of its sacks **exactly `k` steps down**, to step `i - k`.
- Sacks on steps below `k` can never move again.
- The player who cannot move **loses**.

Both play as well as possible, and you move first. A first move is **winning** if after it you are sure to win. Two moves are different if they differ in the step or in the number of sacks.

Write the function `winningMoves(n, k, a)` (in Python and C: `winning_moves`) that returns the number of winning first moves, the lowest step of such a move and the number of sacks it carries.

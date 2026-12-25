A hospital has floors `0` to `n - 1`. Floor `i` has `a[i]` empty wheelchairs. Two ward helpers, Meena and Farid, play a game with them. Meena moves first and they take turns.

The lift goes exactly `k` floors down. In one move a helper chooses a floor `i` with `i ≥ k` that has at least one wheelchair, and sends any number `t` of them, `1 ≤ t ≤ a[i]`, to floor `i - k`. Wheelchairs on floors `0` to `k - 1` never move again. A helper who has no move on their turn loses.

Both play as well as possible. **Count the first moves of Meena after which she is sure to win.** Two moves are different if they use a different floor `i` or a different number `t`. The answer is `0` if Farid wins whatever she does.

Write the function `winningMoves(n, k, a)` (in Python and C: `winning_moves`).

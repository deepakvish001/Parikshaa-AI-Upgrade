**Count the first moves of Meena after which Meena is sure to win.** The answer is `0` if Farid wins whatever the first move is.

- There are floors `0` to `n - 1`. Floor `i` has `a[i]` wheelchairs.
- Meena moves first, and Meena and Farid take turns.
- A move chooses a floor `i` with `i ≥ k` that has at least one wheelchair, and sends `t` of them, `1 ≤ t ≤ a[i]`, to floor `i - k`.
- Wheelchairs on floors `0` to `k - 1` never move again. A player with no move loses.
- Both play as well as possible. Two moves are different if they use a different floor `i` or a different number `t`.

Write the function `winningMoves(n, k, a)` (in Python and C: `winning_moves`).

**For every `k` from `0` to `n - 1`, find the largest total income of a season with exactly `k` moves.** A season has `n` weeks. In week `i` all hives stand at one place: the mustard field, bringing `mustard[i]` rupees, or the litchi orchard, bringing `litchi[i]`.

Between two weeks all hives may move to the other place; that is one **move**. In week `1` either place may be chosen, and this is not a move.

Write `allMoves(n, mustard, litchi)` (in Python and C: `all_moves`) that returns these `n` numbers.

A bee keeper in Bihar has two places for his hives: a mustard field and a litchi orchard. The season has `n` weeks. In week `i` all hives stand at one place for the whole week. They bring `mustard[i]` rupees if they stand in the mustard field, and `litchi[i]` rupees if they stand in the orchard.

Between two weeks he can move all hives to the other place. That is one **move**. In week `1` he can start at either place, and this is not a move.

A helper with a truck wants to know beforehand how many moves there will be.

**For every `k` from `0` to `n - 1`, find the largest total income of a season with exactly `k` moves.**

Write the function `allMoves(n, mustard, litchi)` (in Python and C: `all_moves`) that returns these `n` numbers.

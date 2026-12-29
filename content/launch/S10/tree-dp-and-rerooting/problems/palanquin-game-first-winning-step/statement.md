`n` villages are joined by `n - 1` roads, and you can walk from any village to any other. Asha and Bhim play a game with one palanquin. Asha moves first and they take turns.

On a turn, the player carries the palanquin along one road to a neighbouring village that **the palanquin has not visited yet in this game**. The starting village counts as visited. The player who cannot move loses. Both play as well as possible.

**For every starting village `s`, find the smallest numbered village that Asha can move to from `s` and still win the game. If Asha cannot win from `s`, the answer for `s` is `0`.**

Write the function `firstWinningStep(n, u, v)` (in Python and C: `first_winning_step`) that returns the `n` answers, for `s = 1, 2, ..., n`.

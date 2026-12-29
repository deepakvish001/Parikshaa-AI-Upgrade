Find who wins a turn-by-turn typing game, and how long the strip is at the end.

The strip is empty at the start. Meena and Raju take turns, one letter at a time, and Meena types first. Meena may type only the letters in the string `x`. Raju may type only those in `y`.

Meena's secret word is `a` and Raju's is `b`. Both know both words. As soon as `a` appears on the strip as consecutive letters, Meena wins. As soon as `b` appears, Raju wins. It does not matter who typed the last letter. Neither word is a part of the other.

A player who can force a win wants it in as few letters as possible. A player who is going to lose delays it as long as possible. If neither can force a win, the game never ends.

**Return the winner when both play their best, with the total number of letters on the strip.**

Write the function `raceWinner(a, b, x, y)` (in Python and C: `race_winner`) that returns `Meena L`, `Raju L` or `Draw`.

Meena and Raju type on one long paper strip, which is empty at the start. They take turns, one letter at a time, and Meena types first. Meena's typewriter has only the letter keys in the string `x`. Raju's has only the keys in `y`.

Meena's secret word is `a` and Raju's is `b`. Both know both words. As soon as `a` appears on the strip as consecutive letters, Meena wins. As soon as `b` appears, Raju wins. It does not matter who typed the last letter. Neither word is a part of the other.

A player who can force a win wants it in as few letters as possible. A player who is going to lose delays it as long as possible. If neither can force a win, the game never ends.

**Find the winner when both play their best, and the total number of letters on the strip at the end.**

Write the function `raceWinner(a, b, x, y)` (in Python and C: `race_winner`) that returns `Meena L`, `Raju L` or `Draw`.

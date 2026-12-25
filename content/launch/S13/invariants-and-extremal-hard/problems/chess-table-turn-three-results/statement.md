In a chess club `n` players have played one game for every pair of players. No game was a draw. The result table has `n` rows of `n` characters: the character in row `i` and column `j` is `1` if player `i` beat player `j`, and `0` otherwise. On the diagonal it is `0`.

The club's prankster Bittu changes the table with one kind of trick. He finds three players `x`, `y`, `z` such that `x` beat `y`, `y` beat `z` and `z` beat `x`. Then he turns all three results around: now `y` beat `x`, `z` beat `y` and `x` beat `z`. He may repeat the trick as often as he likes, each time on the table as it is now.

Read the table as one long string: row 1, then row 2, and so on.

**Find the smallest such string, in dictionary order, that Bittu can reach.** Doing nothing is allowed too.

Write the function `smallestTable(n, table)` (in Python and C: `smallest_table`) that returns the rows of that table.

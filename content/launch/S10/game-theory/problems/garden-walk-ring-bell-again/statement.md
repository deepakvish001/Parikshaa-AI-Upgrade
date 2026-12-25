A garden has `n` spots and `m` one-way paths. Two children share one token. On a turn, the child to move pushes the token along one path that starts where the token is. The child who has no path to use loses.

Some spots have a **bell**. If a child pushes the token **onto a bell spot**, that child rings the bell and **moves again**. Otherwise the turn passes to the other child. Each child wants to win; if winning is impossible, to keep the game going for ever.

**For every spot, decide the result for the child who moves first when the token starts there**: `W` (can force a win), `L` (the other child can force a win), or `D` (neither can force it, the game can go on for ever).

The starting spot does not give an extra turn, even if it has a bell.

Write the function `judgeSpots(n, bell, paths)` (in Python and C: `judge_spots`) that returns the string of results.

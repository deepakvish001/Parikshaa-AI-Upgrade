For every starting spot, decide who can force a win in a token game.

- `n` spots and `m` one-way paths. Two players share one token.
- A turn pushes the token along one path starting where it is. A player with no path to use loses.
- Some spots have a **bell**. If a player pushes the token **onto a bell spot**, that player **moves again**. Otherwise the turn passes.
- Each player wants to win; if that is impossible, to keep the game going for ever.

**For every start spot, give the result for the first mover**: `W` (can force a win), `L` (the other can force a win), or `D` (neither can, the game can go on for ever).

The starting spot gives no extra turn, even with a bell.

Write the function `judgeSpots(n, bell, paths)` (in Python and C: `judge_spots`) that returns the string of results.

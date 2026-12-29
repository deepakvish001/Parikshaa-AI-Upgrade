For each range of days, find who wins a lamp game played over them one after another.

- `n` flower beds and `m` one-way paths, each from a smaller bed number to a larger one.
- There are `d` days; day `i` has a starting bed `s[i]`.
- For days `l..r`, a lamp starts on bed `s[l]`. Meera and Kabir take turns, Meera first. A turn moves the lamp along one path.
- If the player to move has no path, the lamp jumps to the starting bed of the next day, and **the same player** still has to move. A jump is not a move.
- If there is no next day in `l..r`, that player loses. Both play as well as possible.

**For each of `q` questions `(l, r)`, find who wins.** Write the function `relayWinners(n, u, v, s, l, r)` (in Python and C: `relay_winners`) that returns one string with `1` (Meera wins) or `0` (Kabir wins) per question.

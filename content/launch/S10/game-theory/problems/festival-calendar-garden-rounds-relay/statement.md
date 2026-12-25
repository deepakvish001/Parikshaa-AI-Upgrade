A temple garden has `n` flower beds and `m` one-way paths. Every path goes from a smaller bed number to a larger one.

A festival calendar has `d` days, and day `i` has a starting bed `s[i]`. Meera and Kabir play the days `l..r` **one after another**. A lamp is put on bed `s[l]`. They take turns, and a turn moves the lamp along one path.

If the player to move finds no path out of the lamp's bed, the lamp jumps to the starting bed of the next day, and **the same player** still has to move. A jump is not a move. If there is no next day in `l..r`, that player loses. Meera moves first. Both play as well as possible.

**For each of `q` questions `(l, r)`, find who wins.** Write the function `relayWinners(n, u, v, s, l, r)` (in Python and C: `relay_winners`) that returns one string with `1` (Meera wins) or `0` (Kabir wins) per question.

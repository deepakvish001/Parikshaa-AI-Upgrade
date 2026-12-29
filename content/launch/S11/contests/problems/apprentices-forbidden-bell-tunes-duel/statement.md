**For every opening of a two-player bell game, say whether the player to move wins, loses, or whether the game can go on for ever.**

- There are `k` bells, named with the first `k` small letters.
- The players take turns. In one turn a player strikes any one bell, and its letter is added to the end of the tune.
- There is a list of `n` **banned phrases**. The moment the tune contains one as a block of adjacent letters, the game stops, and the player who struck that last bell **loses**.
- You get `q` openings. An opening is a tune already rung, with no banned phrase in it. It is now some player's turn.
- Both play in the best way: a player who can win wants to win in as few strikes as possible, and a player who must lose wants to last as many strikes as possible.

Answer `WIN t` or `LOSE t`, where `t` is the number of strikes still to come, including the losing one. If neither player can force the other to lose, answer `DRAW`.

Write the function `bellDuel(k, banned, openings)` (in Python and C: `bell_duel`) that returns the answer for every opening.

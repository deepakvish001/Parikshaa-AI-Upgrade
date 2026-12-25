In an old town of bell casters, two apprentices test a row of small bells. There are `k` bells, named with the first `k` small letters. The two take turns. In one turn, a player strikes one bell of their choice, and its letter is added to the end of the tune.

The master has a list of `n` **banned phrases**. The moment the tune contains a banned phrase as a block of letters next to each other, the game stops, and the player who struck that last bell **loses**.

You are asked about `q` openings. An opening is a tune that has already been rung, and it contains no banned phrase. It is now some player's turn. Both play in the best way: a player who can win wants to win in as few strikes as possible, and a player who must lose wants to last as many strikes as possible.

**For every opening, say whether the player to move wins, loses, or whether the game can go on for ever.** Answer `WIN t` or `LOSE t`, where `t` is the number of strikes still to come, including the losing one. If neither player can force the other to lose, answer `DRAW`.

Write the function `bellDuel(k, banned, openings)` (in Python and C: `bell_duel`) that returns the answer for every opening.

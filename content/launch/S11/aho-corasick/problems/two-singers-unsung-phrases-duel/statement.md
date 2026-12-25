Two friends in the hostel play a singing duel with the first `k` lowercase letters as notes. They build one tune, taking turns: each turn adds exactly one note at the end. The warden has `m` **banned phrases**. Whoever adds a note that makes a banned phrase appear in the tune loses at once. A player cannot pass.

You are given `q` openings: tunes already sung, none holding a banned phrase. For each one, it is the turn of the player we will call *first*, and both play perfectly. A player who can force a win wants to finish **as soon as possible**; a player who must lose holds out **as long as possible**.

**For every opening, say whether the first player wins or loses, and after how many more notes** (counting the losing note). If neither can be forced to lose, say `FOREVER`.

Write the function `gameResults(k, words, openings)` (in Python and C: `game_results`) that returns one string per opening: `WIN t`, `LOSE t` or `FOREVER`.

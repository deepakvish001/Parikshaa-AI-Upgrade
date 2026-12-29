Two players build one string from the first `k` lowercase letters, taking turns: each turn adds exactly one letter at the end. There are `m` **banned phrases**. Whoever makes a banned phrase appear loses at once. A player cannot pass.

You are given `q` openings: strings already built, none holding a banned phrase. For each one, it is the turn of the player we call *first*, and both play perfectly. A player who can force a win wants to finish **as soon as possible**; a player who must lose holds out **as long as possible**.

**For every opening, say whether the first player wins or loses, and after how many more letters** (counting the losing one). If neither can be forced to lose, say `FOREVER`.

Write the function `gameResults(k, words, openings)` (in Python and C: `game_results`) that returns one string per opening: `WIN t`, `LOSE t` or `FOREVER`.

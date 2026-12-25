At the college fest, the ground is a grid with `r` rows and `c` columns. Each cell is one of these:

- `D`: a student who is **already dancing**;
- `1`, `2`, `3` or `4`: a shy student. The digit `k` means: this student starts dancing only when **at least `k` neighbours** are dancing;
- `.`: an empty spot.

Neighbours are the cells directly up, down, left and right. Time moves in minutes. At each minute, every shy student who has enough dancing neighbours at that moment starts to dance, all together. A dancer never stops.

**Find how many students are dancing in the end, and the last minute at which someone starts.** If nobody new ever starts, that minute is `0`.

Write the function `danceFloor(ground)` (in Python and C: `dance_floor`) that returns the two numbers.

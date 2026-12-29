**Write the function `int mark_runs(char mark)`.** It returns how many runs one scorebook mark adds (negative for `W`).

- A digit `0` to `9` adds that many runs.
- A small letter means extras: `a` is 1 run, `b` is 2 runs, and so on up to `z`, which is 26 runs.
- A capital `W` is a wicket: the team **loses** 5 runs.
- A dot `.` adds nothing.

**Also write `char badge_for(int count)`**, which returns a badge letter. `count` is the number of balls that added more than 0 runs: 0 gives `A`, 1 gives `B`, ..., 25 gives `Z`, and 26 starts again at `A`.

The given program reads the marks (no spaces between them), adds up your answers and prints the total and the badge.

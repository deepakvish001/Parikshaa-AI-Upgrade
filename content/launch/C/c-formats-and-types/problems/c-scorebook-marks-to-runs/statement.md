A scorer in a gully cricket match writes one mark for every ball, with no spaces between the marks.

- A digit `0` to `9` means the batters scored that many runs.
- A small letter means extras: `a` is 1 run, `b` is 2 runs, and so on up to `z`, which is 26 runs.
- A capital `W` means a wicket, and the team **loses** 5 runs.
- A dot `.` means nothing happened.

**Write the function `int mark_runs(char mark)`** that returns how many runs one mark adds (it is negative for `W`).

The program around it reads the marks, adds up your answers and prints the total. It also prints a **badge**: count the balls that added more than 0 runs. A count of 0 gives the badge `A`, 1 gives `B`, ..., 25 gives `Z`, and 26 starts again at `A`.

**Also write `char badge_for(int count)`**, which returns that badge.

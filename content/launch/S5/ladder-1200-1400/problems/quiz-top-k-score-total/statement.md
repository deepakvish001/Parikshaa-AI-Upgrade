The inter-school quiz league in Lucknow keeps a big scoreboard in the hall. Every round, a team's score is written on the board. Sometimes the jury rechecks an answer sheet and a score is wiped off again.

The sponsor, Srivastava ji, pays a prize fund equal to the **sum of the `k` highest scores** on the board. Before every break the anchor asks the scorer for the current fund.

You get `k` and then `q` commands, one per line:

- `1 x`: the score `x` is written on the board.
- `2 x`: one score equal to `x` is wiped off. It is always on the board. If several scores equal `x`, any one of them goes.
- `3`: **print the sum of the `k` highest scores on the board.** If the board has fewer than `k` scores, print the sum of all of them; an empty board gives `0`.

Equal scores are different entries: two scores of `7` on the board count twice.

Write the class `TopBoard` with the methods `add(x)`, `remove(x)` and `bestSum()` (in Python: `best_sum`; in C: the functions `board_add`, `board_remove`, `board_best_sum`). There can be `8 · 10^4` commands, so sorting the board for every question is too slow, and the fund can pass `2^31`: use 64-bit integers.

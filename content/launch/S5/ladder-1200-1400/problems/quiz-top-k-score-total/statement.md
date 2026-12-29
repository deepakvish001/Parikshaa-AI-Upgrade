Keep a board of scores and answer the sum of the `k` highest. You get `k` and then `q` commands:

- `1 x`: the score `x` is written on the board.
- `2 x`: one score equal to `x` is wiped off. It is always on the board.
- `3`: **print the sum of the `k` highest scores on the board.** If there are fewer than `k` scores, print the sum of all of them; an empty board gives `0`.

Equal scores are different entries: two scores of `7` count twice.

Write the class `TopBoard` with the methods `add(x)`, `remove(x)` and `bestSum()` (in Python: `best_sum`; in C: the functions `board_add`, `board_remove`, `board_best_sum`). There can be `8 · 10^4` commands, so sorting the board for every question is too slow. The sum can pass `2^31`: use 64-bit integers.

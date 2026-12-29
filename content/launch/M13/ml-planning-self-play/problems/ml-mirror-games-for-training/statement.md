Build training rows from self-play records with 8 symmetries, and find the lowest loss any net could reach on them.

**Write `lowest_loss(boards, mover, visits, winner)`.** `M` records on an `n` by `n` board:

- `boards[i]` `(n, n)`: `1` for a stone of player 1, `-1` for one of player 2, `0` empty;
- `mover[i]`: who moves, `1` or `-1`;
- `visits[i]`, length `n * n + 1`: search visits per move: the cells row by row, then **pass**;
- `winner[i]`: `1`, `-1`, or `0` (draw).

**Rows.**

1. Seen from the mover: own stones `1`, others `-1`; the player's identity is not given to the net.
2. Value target $z$: `1` if the mover won, `-1` if lost, `0` for a draw. Policy target $\pi$: the share of visits of each move.
3. Each record gives **8 rows**: the board, turned 90, 180 and 270 degrees, and the mirror of each of these four. Moves turn with their cells; pass stays pass. All 8 are kept, even if some look alike.

**Loss** of one row, the net giving value $v$ and chances $p$ over $n^2 + 1$ moves:

$$(z - v)^2 - \sum_a \pi_a \log p_a$$

(natural log; $\pi_a = 0$ adds nothing). The data loss is the mean over all $8M$ rows. A perfect net may answer anything, but must give the **same answer for the same board**.

**Return** the number of different boards among the rows, and the value part and policy part of the lowest possible loss. Do not change the inputs.

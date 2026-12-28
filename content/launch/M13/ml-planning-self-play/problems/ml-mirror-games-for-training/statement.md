A hostel club lets its program play our board game **Chaupaal** against itself and trains a net on these games. The loss falls, then stands still well above 0. Is the training broken, or is this the best that any net can do on this data? You find the number that settles it.

The board has `n` rows and `n` columns. There are `M` records. Record `i` holds

- `boards[i]`, shape `(n, n)`: `1` for a stone of player 1, `-1` for a stone of player 2, `0` for an empty cell;
- `mover[i]`: who is to move, `1` or `-1`;
- `visits[i]`, length `n * n + 1`: how often the search tried each move. The first `n * n` numbers belong to the cells, row by row, the last one to **pass** (no stone);
- `winner[i]`: who won this game in the end, `1` or `-1`, or `0` for a draw.

**The training rows.**

1. The net always looks from the side of the mover: own stones are `1`, stones of the other are `-1`. It does not learn which player that is.
2. The value target $z$ is `1` if the mover won the game, `-1` if the mover lost, `0` for a draw. The policy target $\pi$ is the share of the visits of each move.
3. The rules of Chaupaal look the same from every side. So each record gives **8 rows**: the board as it is, turned by 90, 180 and 270 degrees, and the mirror image of each of these four. A move turns together with its cell; pass stays pass. All 8 rows are kept, also when some of these boards look alike.

**The loss.** For a board the net answers with a value $v$ and with chances $p$ over the $n^2 + 1$ moves, which sum to 1. The loss of one row is

$$(z - v)^2 - \sum_a \pi_a \log p_a$$

with the natural logarithm; a move with $\pi_a = 0$ adds nothing. The loss of the data is the mean over all $8M$ rows.

Imagine a perfect net: it may give any answer for any board, with no limit on its size. Only one thing binds it: for the **same board** it gives the same answer every time.

**Write `lowest_loss(boards, mover, visits, winner)`.** Return three things: how many different boards there are among the $8M$ rows, and the two parts of the lowest possible loss of the data, first the value part, then the policy part. Do not change the inputs.

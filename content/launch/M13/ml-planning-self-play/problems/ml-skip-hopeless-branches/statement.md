Search a two-player marble game with alpha-beta pruning, and count how many finished games were looked at.

**Write `careful_search(cells, start, m, greedy)`.** `cells` is an integer array `(R, C)` of toffees, `start` a (row, column) pair counted from 0.

**Game.** One shared marble starts at `start`. Kabir moves first, then they alternate. A move pushes the marble up, right, down or left to a cell not used in this game (start counts as used); the mover gets that cell's toffees (pays, if negative). The game ends after `m` moves, or earlier if the marble cannot move. The **lead** is Kabir's toffees minus Neha's. Kabir maximises, Neha minimises.

**Search.** Each position gets `low` and `high`; the first has $low = -\infty$, $high = +\infty$.

- At a finished game read the lead; this position is **looked at**.
- Else try moves in order; each child gets the current `low` and `high`. When a move returns its lead, Kabir raises `low` to it if larger, or Neha lowers `high` to it if smaller.
- As soon as `low ≥ high`, **skip** the remaining moves. The best lead found goes up.

Move order: if `greedy` is 0, it is up, right, down, left. If `greedy` is 1, try the cell with the **most toffees first**; equal cells keep that order.

**Return the lead with best play by both, and the number of finished games looked at.**

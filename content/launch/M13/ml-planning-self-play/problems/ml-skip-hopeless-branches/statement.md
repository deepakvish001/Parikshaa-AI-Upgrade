Kabir and Neha draw a grid of `R` rows and `C` columns in the courtyard and write a number of toffees into every cell. **One** marble, shared by both, starts at the cell `start`. Kabir moves first, then they take turns.

The mover pushes the marble to a neighbour cell (up, right, down or left) where it has not been in this game; the start cell counts as used. The mover then gets the toffees of that cell. If the number is negative, the mover pays that many. The game ends after `m` moves in all, or earlier when the marble cannot move. The **lead** is Kabir's toffees minus Neha's. Kabir wants it large, Neha wants it small.

They search the whole game by hand, but skip what cannot matter. The search goes like this:

- Every position is reached with two numbers: `low`, a lead that Kabir can already make sure of by an earlier choice, and `high`, a lead that Neha can already keep it down to. The first position has $low = -\infty$ and $high = +\infty$.
- At a finished game, the lead is read off. This position is **looked at**.
- Otherwise the possible moves are tried in order, and each new position gets the `low` and `high` of this moment. When a move comes back with its lead, Kabir raises `low` to it if it is larger, or Neha lowers `high` to it if it is smaller, depending on who moved.
- As soon as `low ≥ high`, the moves that are left here are **skipped**. The best lead found here goes back up.

If `greedy` is 0, the order of moves is up, right, down, left. If `greedy` is 1, the mover tries the cell with the **most toffees first**; equal cells keep the order up, right, down, left.

**Write `careful_search(cells, start, m, greedy)`.** `cells` is an integer array of shape `(R, C)` and `start` is a pair of row and column, counted from 0. Return the lead when both play as well as possible, and how many finished games were looked at.

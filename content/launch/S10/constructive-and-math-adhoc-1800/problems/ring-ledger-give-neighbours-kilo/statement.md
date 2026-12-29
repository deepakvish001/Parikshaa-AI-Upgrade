Find the fewest moves that change the ledger from `a` to `b`.

- `n` stalls stand in a **circle**; stall `1` and stall `n` are neighbours.
- Stall `i` shows `a[i]` kilos and should show `b[i]`.
- One move: pick a stall; its number goes **down by 2** and each neighbour goes **up by 1**. Numbers may be negative during the work.

**Find the fewest moves, or `-1` if impossible.**

Write the function `fewestMoves(n, a, b)` (in Python and C: `fewest_moves`).

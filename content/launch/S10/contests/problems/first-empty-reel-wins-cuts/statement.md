Count the winning first cuts of a two-player game on `n` reels.

- Reel `i` holds `a[i]` metres. Two crews take turns.
- In one turn a crew picks one reel and cuts off `d` whole metres, where `1 ≤ d ≤ k` and `d` is not more than the reel holds.
- **The game ends at once when any reel becomes empty, and the crew that made that cut wins.**
- Both crews play as well as possible.

**Count the pairs (reel, `d`) after which the first crew is sure to win.** Cuts are different if the reel or `d` differs, even when two reels have the same length.

Write the function `winningCuts(n, k, a)` (in Python and C: `winning_cuts`).

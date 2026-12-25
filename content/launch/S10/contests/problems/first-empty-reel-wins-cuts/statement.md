Two splicing crews play a game with `n` reels of fibre. Reel `i` holds `a[i]` metres. The crews take turns. In one turn a crew picks one reel and cuts off `d` whole metres, where `1 ≤ d ≤ k` and `d` is not more than what the reel holds.

**The game ends at once when any reel becomes empty, and the crew that made that cut wins.** Both crews play as well as possible.

**Count the winning first cuts:** the pairs (reel, `d`) after which the first crew is sure to win. Two cuts are different if the reel or `d` is different, even when two reels have the same length.

Write the function `winningCuts(n, k, a)` (in Python and C: `winning_cuts`) that returns this count.

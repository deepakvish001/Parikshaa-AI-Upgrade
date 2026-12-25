`n` players practise a passing drill. Player `i` always passes the ball to player `p_i`, and no two players pass to the same player. A player may pass to himself.

The ball starts with player `1`. The coach wants it to **come back to player 1 for the first time after exactly `k` passes**.

In one **swap** she picks two players and exchanges whom they pass to: `p_x` and `p_y` change places.

**Find the smallest number of swaps she needs.**

Write the function `fewestSwaps(n, k, p)` (in Python and C: `fewest_swaps`).

`n` players pass a ball, and player `i` always passes it to player `p_i`. No two players pass to the same player, and a player may pass to himself. The ball starts with player `1`.

In one **swap** you pick two players and exchange whom they pass to: `p_x` and `p_y` change places.

The ball must **come back to player 1 for the first time after exactly `k` passes**. **Find the smallest number of swaps needed.**

Write the function `fewestSwaps(n, k, p)` (in Python and C: `fewest_swaps`).

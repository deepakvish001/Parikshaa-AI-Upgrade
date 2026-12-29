**Choose a number of grass bundles for every patch of an `R` by `C` grid so that the total cost is as small as possible. Find that cost.**

- **Every** patch gets a whole number of bundles from `0` to `K`.
- Putting `x` bundles on the patch in row `i` and column `j` costs `cost[i][j][x]`. These costs follow no rule: more bundles can cost less.
- For each pair of patches that share a side, with `a` and `b` bundles, you pay a further `W * |a + b - T|`.

Write the function `minCost(R, C, K, T, W, cost)` (in Python and C: `min_cost`). In it, `cost[p]` is the list of `K + 1` costs of patch `p`, with patches numbered row by row from `0`.

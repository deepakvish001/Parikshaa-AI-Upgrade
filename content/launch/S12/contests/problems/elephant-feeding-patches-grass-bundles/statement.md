An elephant camp has a feeding ground cut into a grid of `R` rows and `C` columns of patches. The rangers put some bundles of grass on **every** patch: any whole number from `0` to `K`.

Putting `x` bundles on the patch in row `i` and column `j` costs `cost[i][j][x]`. These costs follow no rule: more bundles can cost less.

An elephant standing between two patches that share a side eats from both, and it wants exactly `T` bundles in all. For each such pair of patches with `a` and `b` bundles, the rangers pay a further `W * |a + b - T|`.

**Choose the bundles on every patch so that the total cost is as small as possible, and find that cost.**

Write the function `minCost(R, C, K, T, W, cost)` (in Python and C: `min_cost`). In it, `cost[p]` is the list of `K + 1` costs of patch `p`, with patches numbered row by row from `0`.

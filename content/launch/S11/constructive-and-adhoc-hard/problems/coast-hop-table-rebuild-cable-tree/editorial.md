## Problem

**Build a tree with unit cables whose leaves are lighthouses 1 to k with exactly the given distances, or report that none exists.**

```text
Input   Output
3       YES
0 3 3   5
3 0 2   1 4
3 2 0   4 5
        5 2
        5 3
```

From lighthouse 1 the paths to 2 and 3 have length 3 and share `(3 + 3 − 2) / 2 = 2` cables. So towers 4 and 5 are common and the two paths split at tower 5.

## Understand The Problem

- `d[i][j]` counts cables, not inner towers.
- Coast lighthouses are exactly the towers with one cable.
- `N` includes the coast lighthouses and the inner towers.

> **Note:** The table may be impossible in several quiet ways: a half step, a fork at lighthouse 1, one lighthouse lying on another path, or one bad pair far down the table.

## Coming Up With The Solution

### Example 1: two forks

Take distances from lighthouse 1 of 3, 4 and 4 to lighthouses 2, 3 and 4, with `d[2][3] = d[2][4] = 3` and `d[3][4] = 2`. Lighthouse 2 gives the path 1, 5, 6, 2. Lighthouse 3 shares `(3 + 4 − 3) / 2 = 2` cables with it, so it grows 6, 7, 3. Lighthouse 4 shares 2 with the path of 2 and 3 with the path of 3, so it follows the path of 3 and branches at tower 7.

**Why this example?** The new lighthouse must follow the old path that agrees with it the longest.

### Brute force

Make one point for every step of every path from lighthouse 1, glue the points that two paths must share, and check the tree by searching from each lighthouse. It is correct but the final search repeats too much work.

### Optimal

Root the tree at lighthouse 1. Lighthouse `x` sits at depth `d[1][x]`. Two root paths stay together for `g = (d[1][x] + d[1][y] − d[x][y]) / 2` cables. So `g` must be a whole number with `g ≥ 1` and `g` smaller than both depths. Add lighthouses one at a time: copy the first `g` cables of the path with the largest `g`, then create new towers down to the depth. The tree is forced, so it is enough to check it: for each pair, the two stored paths must agree at position `g` and differ at position `g + 1`. That takes two lookups per pair.

## Writing The Solution

Read the input, call `coastNetwork`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:coast-hop-table-rebuild-cable-run]]

The time complexity is O(k^2 + k · D) and the extra space is O(k · D).

Common mistake: trusting the construction without checking all pairs.

**Three distances fix where two paths part; build what is forced and then verify.**

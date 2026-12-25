## Problem

**Make exactly k all-marble a by b blocks using as few marble tiles as possible.**

```text
Input       Output
1           #####.
5 6 2 3 5   #####.
            ####..
            ......
            ......
```

With height 3 a column of places holds 2, and 5 = 2·2 + 1. So 4 full columns and 2 more tiles, 14 in all. No other block is cheaper.

## Understand The Problem

- A place is an `a × b` block of marble, and places may overlap.
- At most `(n−a+1)·(m−b+1)` places fit, on a fully marble floor.
- For `k = 0` the answer uses no marble.

> **Note:** The inlay cannot be turned, so its height and width play different roles.

## Coming Up With The Solution

### Example 1: a tall inlay

Take a 6 by 6 floor, a 3 by 1 inlay and k = 7. Height 4: each column holds 2 places, 7 = 3·2 + 1, so 3 full columns (12 tiles) and a line of 1 + 2 = 3, 15 tiles. Height 6: each column holds 4 places, 7 = 1·4 + 3, so 1 full column (6 tiles) and a line of 3 + 2 = 5, 11 tiles. Height 5: 7 = 2·3 + 1, so 10 + 3 = 13 tiles. The full height wins.

**Why this example?** Each partial column wastes a−1 tiles, so the choice of height matters a lot for a tall inlay.

### Brute force

Try every set of marble spots. That is 2^(n·m) floors.

### Optimal

In a best floor the marble is one block with straight sides and at most one extra partial column. Fix the block height H. Each new full column after the first b−1 adds H−a+1 places, so write k = q·(H−a+1) + r. That needs q+b−1 full columns, and if r > 0 a further column of r+a−1 tiles, which is shorter than H. Check that the width fits in m and compare the tile counts over all H. The full height always fits when k ≤ (n−a+1)(m−b+1).

## Writing The Solution

Read the input, call `layMarble`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:exact-inlay-spots-fewest-marbl-run]]

The time complexity is O(n·m) and the extra space is O(n·m).

Common mistake: assuming the block should be as square as possible, or counting the extra column as only r tiles.

**Fix one side of the shape, and the other side follows from a division.**

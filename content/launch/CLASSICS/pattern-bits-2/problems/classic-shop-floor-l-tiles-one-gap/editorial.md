## Problem

**Cover all cells of a `2^k` square floor except the tap's cell with L-shaped pavers, and print the paver number on every cell.**

```text
Input   Output
2 1 4   2 2 3 0
        2 1 3 3
        4 1 1 5
        4 4 5 5
```

The tap is at row 1, column 4. Paver 1 sits on the three middle cells that are not in the tap's quarter. Now every quarter has exactly one blocked cell, so each needs one more paver.

## Understand The Problem

- The numbers are only names for pavers; any order of numbering is accepted.
- Each number must appear three times and fit inside a `2 × 2` square.
- The tap can be anywhere, not only in a corner.

> **Note:** The number of free cells `4^k - 1` always divides by 3.

## Coming Up With The Solution

### Example 1: Tap at row 3, column 2 of a 4 by 4 floor

Row 3, column 2 is in the bottom left quarter. So the first paver covers the centre cells of the other three: (2,2), (2,3) and (3,3). Those three cells and the tap are now one blocked cell per quarter. Each quarter is `2 × 2`, so its three free cells take one paver each.

**Why this example?** The tap is not in a corner and not in the first quarter, so it shows how the centre paver is chosen.

### Brute force

Fill the first empty cell with one of four L shapes and step back when stuck. Just finding the empty cell each time costs hundreds of millions of steps at `k = 8`.

### Optimal

Split the square into four quarters. The tap is in one. Put one paver on the three centre cells that belong to the other three quarters. Now each quarter has one blocked cell, which is the same problem with half the side. A square of side 1 is already done. Each call places one paver, so the work equals the number of cells.

## Writing The Solution

Read the input, call `paveFloor`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-shop-floor-l-tiles-one-run]]

The time complexity is O(4^k) and the extra space is O(4^k) for the floor, O(k) for the recursion.

Common mistake: Testing which quarter holds the blocked cell without adding the corner of the current square.

**When a rule needs one special cell per part, make the special cells yourself.**

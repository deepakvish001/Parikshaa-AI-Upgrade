## Problem

**Build stack heights with the given row maxima, column maxima and exact total.**

```text
Input     Output
1         2 3
4 2 12    2 2
3 2 2 1   0 2
2 3       0 1
```

The row needing 3 and the column needing 3 share one stack. A row needing 2 and the column needing 2 share another. The rows needing 2 and 1 get stacks in the tallest column. These use 8 blocks, and 4 more go onto other tiles.

## Understand The Problem

- A stack on tile `(i, j)` is at most `min(r_i, c_j)`.
- Every row and every column needs one stack that reaches its value.
- The total can be far above 32 bits.

> **Note:** The two drawings cannot both be right unless their largest values are equal.

## Coming Up With The Solution

### Example 1: two rows and three columns

Take r = 4, 1 and c = 4, 1, 1 with V = 8. Both tops are 4. Height 4: one row and one column share a stack. Height 1: one row and two columns, so two stacks. The fewest is 4 + 1 + 1 = 6. The most is 4+1+1+1+1+1 = 9. To reach 8 add 2 blocks onto tiles that still have room.

**Why this example?** One height has more columns than rows, so a column must borrow the tallest row.

### Brute force

Try every grid of heights. Even a 5 by 5 grid with heights up to 3 has about 10^15 grids.

### Optimal

First check max r = max c. For a height h, rows that need h and columns that need h can only be satisfied by stacks of h or more, and a stack of exactly h serves at most one such row and one such column. So at least h times the larger count is needed for each h. Reach it by walking the needs from high to low: pair a row and a column of the same height, and send a leftover one to the tallest column or row. The largest model puts min(r_i, c_j) everywhere. Raising any stack towards that limit changes no maximum, so every total in between is reachable: add the spare blocks tile by tile.

## Writing The Solution

Read the input, call `buildModel`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-drawings-exact-block-count-run]]

The time complexity is O(n·m + n log n + m log m) and the extra space is O(n·m).

Common mistake: taking the larger of the two sums of maxima as the fewest blocks.

**Find the smallest and the largest model; if one block can be moved in between, every total works.**

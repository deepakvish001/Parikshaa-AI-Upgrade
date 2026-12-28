## Problem

**Multiply a table that is known tile by tile with a wool list, using only the tiles that hold something.**

```text
Input         Output
1             8.0000 -1.0000
2 2 2 3       16.0000 1.0000
2 1           20.0000 -4.0000
2 1
1 0
2 1
5 -1
0 0 plain 3
0 1 full
1
2
1 1 full
4
```

The first tile row has a plain tile with 3 and a full tile, and their parts are added. The second has one full tile with 4.

## Understand The Problem

- Heights cut `Y`, widths cut `X`.
- Every tile of a tile row adds to the same piece of `Y`.
- An empty tile row still has its rows in the answer.

> **Note:** The rule of the product for numbers, row times column, holds for tiles too, as long as the cuts of `M` and `X` fit together.

## Coming Up With The Solution

### Example 1: one row of two tiles

Heights 2, widths 2 and 1, a plain tile 5 and a full tile with rows 1 and 0. `X` has rows 1, 2, 3. The plain tile gives (5, 10), the full tile (3, 0). `Y` is (8, 10).

**Why this example?** It shows a cheap tile and a full tile adding into one piece.

### Brute force

Write out `M` with all its zeros and multiply. With 60000 rows and columns that is 3.6 billion numbers, about 29 GB.

### Optimal

Add up the sizes once to know where each piece begins. Start `Y` with zeros. For each tile in the dictionary read its piece of `X`, multiply by the tile, or by `c` alone, and add the result to its piece of `Y`. Empty tiles cost nothing at all.

## Writing The Solution

Read the input, call `carpet_times`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(F k + P k) and the extra space is O(H k).

Common mistake: Writing the part into `Y` instead of adding it. With one tile in a row it looks right, with two the first is lost.

**Know the shape of the zeros, and the work goes only where the numbers are.**

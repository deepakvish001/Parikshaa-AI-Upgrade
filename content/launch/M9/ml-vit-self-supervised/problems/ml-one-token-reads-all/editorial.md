## Problem

**Let one extra token read all tiles by attention, and return its own weight, a map over the tiles and the mixed output.**

```text
Input         Output
1             0.090031 5.794875
1 2 2 1       0.731059 0.268941
1 0
0 1 1 1
0 0 0 1 1 0
1 0
0 1
10 0
```

The class token scores 0, 2 and 1, so the first tile gets most of the weight, but the output comes mainly from the value 20 of the second tile.

## Understand The Problem

- The class token is row 0 of the tokens and of the position table.
- The first softmax has `N + 1` entries, the map only `N`.
- `d` is the width of the keys; `D` is the width of a token.

> **Note:** Only the class token's row is needed here. The full table for 10000 tiles would hold 100 million numbers, about 800 MB.

## Coming Up With The Solution

### Example 1: a very proud token

Take scores 1000 for the class token and 3, 3, 4 for three tiles. The class weight is 1 in floating point and the tile weights are exactly 0. For the map use 3, 3, 4 alone: subtract 4, take exp and get 0.368, 0.368, 1. Their sum is 1.736, so the map is 0.212, 0.212, 0.576.

**Why this example?** Dividing the tile weights by their sum would be 0 divided by 0 here.

### Brute force

Loop over every row and every number of its key and value. It is correct, but slow for 10000 tiles in Python.

### Optimal

Stack and add positions first. Take the query of row 0 and get all scores with one matrix product and one product with the query. Subtract the largest score before exp, so the largest term is 1. The common denominator cancels in the map, so the map is a softmax of the tile scores with their own largest score removed. Reshape it to rows and columns.

## Writing The Solution

Read the input, call `read_out`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N D d) and the extra space is O(N d).

Common mistake: Taking the map from finished weights. When the class token looks almost only at itself, the information about the tiles is already lost.

**Leave a row out before the softmax, never after it.**

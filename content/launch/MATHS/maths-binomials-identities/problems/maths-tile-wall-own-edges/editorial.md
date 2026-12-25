## Problem

**Read one tile of a sum triangle whose two edges hold given numbers.**

```text
Input       Output
5 2         27
2 1 3 4 7
5 1 2 6 3
```

Building the wall of sample 1 gives row 4 as 4, 11, 16, 10, 6. Tile 2 of row 5 is the sum of 11 and 16, which is 27.

## Understand The Problem

- The edge tiles are fixed by the input; only inner tiles are sums.
- The final tile is a mix of edge values, each counted some number of times.
- When `k` is 0 or `n`, the tile is an edge tile and is read directly.

> **Note:** Pascal's rule says `C(a, b) = C(a−1, b−1) + C(a−1, b)`. It is the same rule the wall uses, so binomials count the routes.

## Coming Up With The Solution

### Example 1: one value alone

Let only `left[1]` be 1 in a wall of 4 rows. It passes to tile 1 of row 2. From there it reaches tile 2 of row 4 through two routes, so that tile holds 2, which is `C(2, 1)`.

**Why this example?** With one nonzero value the count of routes is visible as the tile itself.

### Brute force

Build every row from the one above. It needs about n²/2 additions, 5 billion for n = 100000, so it is far too slow.

### Optimal

The sums are linear, so treat each edge value alone. Tile 0 of row `i` feeds only tile 1 of row `i + 1`, because the tile below it on the edge is fixed. From `(i+1, 1)` to `(n, k)` there are `n − i − 1` moves, of which `k − 1` go right: `C(n − i − 1, k − 1)` routes. For the right edge the start is `(i+1, i)`, giving `C(n − i − 1, k − i)`. Add all contributions with precomputed factorials.

## Writing The Solution

Read the input, call `wallTile`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-tile-wall-own-edges-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: counting routes from the edge tile itself as `C(n − i, k)`, which also counts routes that walk along the edge.

**When a rule is a sum, ask how many times each starting value is counted.**

## Problem

**Learn the weights of `K` shifted grids from the log, then give each asked place its value and the number of its tiles that have learnt.**

```text
Input            Output
1                2.000000 2
100 60 20 30 2   1.000000 1
2 4              0.000000 0
0.5 0.5          1.000000 2
35 20 4 -1 -1
10 50 1 38 25
35 20
25 10
99 59
15 45
```

The place (25, 10) was never seen, yet it has the value 1, since it lies on the same tile of grid 0 as (35, 20).

## Understand The Problem

- One step changes exactly `K` weights.
- A tile that hangs over the edge is a tile of its own.
- The next place is only asked for its value.

> **Note:** Large tiles make learning quick, many grids make it fine. Two places a little apart share most tiles, places far apart share none.

## Coming Up With The Solution

### Example 1: a line with two grids

Take only $x$, with `w` = 10 and grids shifted by 0 and 5. Place 7 has the tiles 0 and 1, place 3 has 0 and 0, place 12 has 1 and 1. After a surprise of 4 at place 7 with $\alpha = 1$ each of its tiles gets 2. The values are 4 at 7, 2 at 3 and 2 at 12, and 0 at 25.

**Why this example?** Both neighbours learn half of it, through different grids.

### Brute force

A dictionary with the key (grid, column, row) is right and simple, but it works out the tiles in plain Python again and again.

### Optimal

Give each tile one number: grid, then row, then column. The largest shift is below `w`, so there can be one column more than in an unshifted grid, and the same for rows. Compute the numbers of all places at once. The loop then sums `K` weights for the present and the next place and adds one step. Mark the present tiles in a table of their own.

## Writing The Solution

Read the input, call `board_values`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + m) K) and the extra space is O((n + m) K) plus the table of weights.

Common mistake: Taking the column count of the unshifted grid. The overhanging tile then has the number of the first tile in the next row, and two far places learn from each other.

**Many coarse grids, a little shifted, see finer than one.**

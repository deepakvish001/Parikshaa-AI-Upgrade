## Problem

**After every raid, count the cells where the prisoner can still be.**

```text
Input    Output
10 4     6 4 2 9
1 4 7
2 1 4
3 8 10
9 5 5
```

The first raid removes cells 4 to 7. By minute 2 he can walk one cell into each end of that block, and the second raid touches what is left.

## Understand The Problem

- Raid minutes grow strictly.
- He may stay still or step one cell.
- The ends of the tunnel let nobody in.

> **Note:** Both `w` and the minutes are up to 10^9, so no array of cells or minutes can exist.

## Coming Up With The Solution

### Example 1: one block in the middle

Take `w = 10` and a raid on cells 3 to 7 at minute 1, leaving 5 cells. At minute 2 the block is 4 to 6. A raid then on cell 8 does not touch it, so the blocks are 4 to 6 and 8, and 6 cells are possible.

**Why this example?** It shows the block shrinking and a new block beside it with a one-cell gap.

### Brute force

Keep yes or no for every cell and move minute by minute. That costs `w` times the last minute.

### Optimal

Think of the impossible cells. Without raids a block loses one cell a minute on each side that is not a wall. A raid adds a block; every block that overlaps or touches it joins it. Gaps between blocks only grow, so blocks never meet by themselves and keep their order. Write the left end as `a + now` and the right end as `b - now`; `a` and `b` never change. Then the total length is `base - rate * now`. A heap holds the minute each block vanishes. Each raid adds one block and each block is removed once.

## Writing The Solution

Read the input, call `hidingPlaces`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:raids-on-the-long-tunnel-run]]

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: leaving two touching blocks separate. Later both shrink and a hole that never existed appears between them.

**Store what time does not change, and let a formula do the ageing.**

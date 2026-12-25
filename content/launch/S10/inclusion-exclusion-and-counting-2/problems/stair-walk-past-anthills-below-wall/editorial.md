## Problem

**Count the east and north walks that stay below the wall and miss every anthill.**

```text
Input   Output
3 2 1   1
2 1
```

Below the wall there are 5 walks from (0, 0) to (3, 2). The anthill (2, 1) is reached by 2 walks, each with 2 ways onward, so 4 walks are lost and 1 remains.

## Understand The Problem

- The wall allows points with y ≤ x only.
- There are at most 1500 anthills.
- The plot can be 100000 wide, too big for a table.

> **Note:** An anthill on the gate or the well gives 0 without special code.

## Coming Up With The Solution

### Example 1: a small square with one anthill

Take n = m = 2 and one anthill at (1, 0). Every walk must start with an east step to (1, 0), since north from the gate crosses the wall. So the answer is 0.

**Why this example?** The wall and one anthill together close every walk.

### Brute force

Fill a table over all points. A square plot of side 100000 has about 5 billion points below the wall.

### Optimal

A walk from a to b with d steps and dy north steps crosses the wall if it reaches the line y = x + 1. Mirror its start in that line: the bad walks number C(d, b.y - a.x - 1). Sort the anthills and put the well last. For each point, take all good walks from the gate and subtract, for every earlier anthill, its first-hit count times the good walks from there. Each bad walk is removed once, at its first anthill.

## Writing The Solution

Read the input, call `countWalks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stair-walk-past-anthills-below-run]]

The time complexity is O(n + k^2) and the extra space is O(n + k).

Common mistake: using the wall formula only from the gate. Between two anthills the wall still stands.

**Count walks by the first obstacle they hit, with the right count between points.**

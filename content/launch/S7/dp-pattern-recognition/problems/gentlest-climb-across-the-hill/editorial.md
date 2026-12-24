## Problem

**Find the cheapest walk from the top left square to the bottom right square.**

```text
Input   Output
2 3     5
1 5 2
3 4 6
```

The path down, right, right passes heights 1, 3, 4, 6. Its rises add to 5, and the other two paths cost more.

## Understand The Problem

- Only two moves exist: right and down.
- The cost of a step is `max(0, new − old)`.
- The start square itself costs nothing.

> **Note:** Falls do not give effort back. They are simply free.

## Coming Up With The Solution

### Example 1: a small slope with a trap

Take rows 0 0 9 and 5 0 0. Moving right then down then right goes through heights 0, 0, 0, 0 and costs nothing. Going right twice climbs 9.

**Why this example?** The first two steps look equal, but only one of the paths stays cheap later. A step by step choice cannot see that.

### Brute force

Try every path. A 300 by 300 grid has far more paths than any computer can walk.

### Optimal

A walk can enter a square only from above or from the left. So its cheapest effort is the smaller of those two efforts, each with the rise of the last step added. Fill row by row. One row of numbers is enough memory.

## Writing The Solution

Read the input, call `leastClimb`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:gentlest-climb-across-the-hill-run]]

The time complexity is O(r · c) and the extra space is O(c).

Common mistake: using the absolute difference of heights, which charges for going down too.

**On a right and down grid, every square needs only its two earlier neighbours.**

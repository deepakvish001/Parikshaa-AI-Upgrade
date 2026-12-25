## Problem

**Find the vertical line inside the wall that cuts the fewest blocks.**

```text
Input     Output
5         2
3 2 3 1
2 4 2
3 2 2 2
2 5 1
3 1 1 4
```

Joints at distance 2 appear in rows 1, 3 and 5, more than at any other distance, so 5 - 3 = 2 blocks are cut.

## Understand The Problem

- A row is not cut only when the pipe passes through one of its joints.
- A joint's position is the sum of the widths to its left.
- The two outer edges are not allowed.

> **Note:** The width can be a billion, so stepping through every distance is too slow.

## Coming Up With The Solution

### Example 1: the best joint hides from the first row

Rows are [5], [3, 2], [3, 1, 1] and [1, 4]. Joint distances are none, then 3, then 3 and 4, then 1. Distance 3 has two rows, so 4 - 2 = 2 blocks are cut.

**Why this example?** The first row has no joint at all, so joints from all rows must be counted.

### Brute force

Try each joint as the pipe and check all rows. With 50000 blocks this is about 2.5 billion steps.

### Optimal

The pipe cuts `m` blocks minus the number of rows that have a joint there. A line between joints cuts all rows, so only joint positions matter. Add widths along each row, count each running sum in a map, and stop before the last block. Sorting the positions and finding the longest group also works.

## Writing The Solution

Read the input, call `fewestCut`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-village-wall-pipe-line-run]]

The time complexity is O(B) and the extra space is O(B).

Common mistake: counting the right edge as a joint, which makes every answer 0.

**To cross the fewest blocks, find the most popular gap.**

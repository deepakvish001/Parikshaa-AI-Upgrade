## Problem

**Say whether every slant line of the design holds only one colour.**

```text
Input     Output
3 4       YES
7 2 5 9
4 7 2 5
8 4 7 2
```

Every cell below the top row and right of the left column equals the cell up and to the left of it. So no line ever changes colour, and the answer is YES.

## Understand The Problem

- A slant line is the set of cells with the same value of row number minus column number.
- The top row and the left column only start lines, so they have nothing to be compared with.
- A single row or column is always striped.

> **Note:** Two different lines may share a colour. Only one line must not change.

## Coming Up With The Solution

### Example 1: a tall narrow design

Take 3 rows of 2 columns: 6 1, then 2 6, then 9 3. In row 1, the 6 is compared with the 6 up and left, a match. In row 2, the 3 is compared with 2, and they differ. The answer is NO.

**Why this example?** The wrong cell is on a line that starts in the left column, which is easy to forget.

### Brute force

Collect the colours of each line in its own set and check that every set has size 1. It is linear in time, but it stores the whole grid again.

### Optimal

A line has one colour exactly when each neighbouring pair on it is equal. So compare each cell with its neighbour up and left. Read a new row, check it against the row above, then forget the older row. Stop at the first mismatch.

## Writing The Solution

Read the input, call `isStriped`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-slanting-stripes-loom-run]]

The time complexity is O(r · c) and the extra space is O(c).

Common mistake: checking only the lines that start in the top row, or comparing only the two ends of a line.

**A property of a whole diagonal can often be checked one neighbouring pair at a time.**

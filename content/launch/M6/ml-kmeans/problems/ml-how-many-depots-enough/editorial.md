## Problem

**Say which run of the log got stuck, or if none did, which number of depots lies farthest below the line between the ends.**

```text
Input             Output
2                 2 0.353553 0
5                 0 0.000000 8
1 2 3 4 5
100 40 25 20 20
3
2 4 8
90 50 60
```

Scaled, k = 2 is at (0.25, 0.25) and lies 0.353553 below the line, more than any other run.

## Understand The Problem

- A fault is a bill above the one just before it; an equal bill is fine.
- The horizontal axis is the number of depots, not the place in the list.
- A run above the line has a negative gap and cannot win, because the ends have gap 0.

> **Note:** The elbow is a rule of thumb. Leave out the last runs and the line changes, and the answer may change with it.

## Coming Up With The Solution

### Example 1: runs with k = 1, 2, 5

Bills 60, 30, 0. Scaled, k = 2 has x = 0.25 and y = 0.5, so 1 - 0.75 = 0.25 and the gap is 0.176777. The ends have 0, so k = 2.

**Why this example?** By place, k = 2 would have x = 0.5 and gap 0, and the first run would win.

### Brute force

Compare every run with every other as whole numbers, after multiplying the divisions away. With at most 50 runs that is quick; it is only more work than needed.

### Optimal

One look at the neighbours finds a rise. Return early when the first and last bill are equal. Otherwise compute both scaled axes and all gaps as arrays, find the largest gap, and take the first run within the tolerance of it.

## Writing The Solution

Read the input, call `pick_depots`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m) and the extra space is O(m).

Common mistake: Using the raw numbers. A bill of thousands against a k below 100 makes the horizontal axis vanish, so scale both first.

**Check the log, scale both axes, take the run deepest below the line.**

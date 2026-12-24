## Problem

**Find the leftmost tip with the smallest height, and that height.**

```text
Input              Output
8                  4 2
1 2 3 -1 7 4 5 8
```

Fork 1 and the row 2, 3 all have branches. In the next row 7 has a branch, then comes 4 with none. So the answer is tag 4 at 2 branches.

## Understand The Problem

- `-1` means no branch on that side.
- A tip has no branch on either side. One empty side is not enough.
- The height is the number of branches, so the first fork is at 0.

> **Note:** Row by row order meets low tips before high ones, and inside a row it goes left to right.

## Coming Up With The Solution

### Example 1: a fork with one side only

Take `9 4 -1 5 6`. Fork 9 has only a left branch, so it is not a tip. Fork 4 has two children. In the next row, 5 has none. The answer is 5 at 2 branches.

**Why this example?** The first fork has an empty side, which tests the meaning of a tip.

### Brute force

Walk the whole tree, collect every tip with its height and its path, and pick the smallest. It is correct but looks at everything even when a tip is right at the start.

### Optimal

Start with a queue holding the first fork. Handle one row at a time, left to right. When a fork has neither child, return it at once with the current height. Otherwise push its children. Since lower rows always come first, the first tip found is the best one.

## Writing The Solution

Read the input, call `nearestTip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:camera-at-nearest-forest-branc-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: treating a fork with one missing child as a tip.

**For the nearest thing in a tree, search row by row and stop at the first hit.**

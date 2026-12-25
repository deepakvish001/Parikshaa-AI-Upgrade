## Problem

**After flips of line switches, count the open switches between the substation and a given point.**

```text
Input       Output
6 8         0
1 2 2 1 5   2
2 3         1
1 3         0
1 2         1
2 3
2 4
2 6
1 5
2 6
```

An open switch counts for a point exactly when the point is below that line.

## Understand The Problem

- `v` in a flip names the line between `v` and its parent.
- A second flip of the same line closes it again.
- The answer counts lines on one path only, not in the whole tree.

> **Note:** The tree can be one line of 10^5 points, so walking up for each question is slow.

## Coming Up With The Solution

### Example 1: a fork with two arms

Points 2 and 3 hang from 1, and point 4 from 3. Positions in subtree order are 1, 2, 3, 4. Opening the line above 3 adds one to positions 3 and 4. So point 4 reads 1 and point 2 reads 0. Opening it again removes the one.

**Why this example?** It shows that one flip changes many answers at once, but all of them sit next to each other.

### Brute force

Walk from v to point 1 and count. A path can have 10^5 lines, so 10^5 questions mean up to 10^10 steps.

### Optimal

Turn the question around: which points does the switch above v touch? Exactly the subtree of v. Find subtree sizes by going from n down to 2, because a parent has a smaller number. Then go from 2 to n and give each child the next free block inside its parent's block. Now every subtree is positions start to start+size-1. A flip adds +1 or -1 to that block, using two point updates on differences. A question is the prefix sum at start of v. Remember the state of each switch to know the sign.

## Writing The Solution

Read the input, call `openSwitches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:open-switches-to-substation-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: deciding the sign from the count at v. That count also includes switches higher up.

**Ask what one change affects; if it is a subtree, number the tree so that it becomes a range.**

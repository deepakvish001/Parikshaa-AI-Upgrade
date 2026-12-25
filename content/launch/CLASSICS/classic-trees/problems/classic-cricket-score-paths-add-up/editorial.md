## Problem

**Count the downward paths of the tree whose values add to k.**

```text
Input    Output
5 8      3
5 2 3
3 4 0
-2 0 5
0 0 0
5 0 0
```

The paths 1-2, 1-2-4 and 1-3-5 each add to 8. No other downward path does, so the answer is 3.

## Understand The Problem

- A path goes only from parent to child, and has at least one node.
- Values can be negative or zero, so a path may still match after going further.

> **Note:** The answer can be large when many values are zero.

## Coming Up With The Solution

### Example 1: two matches from one start

Take a chain with values 1, 2, -2 and k = 1. The top totals are 1, 3, 1, with 0 before the start. At the first node we look for 0: found once. At the third node we look for 0 again: found once. The answer is 2.

**Why this example?** A zero-sum piece in the middle makes two different paths match, so we must count, not just check.

### Brute force

From every node walk up to the top, adding values, and count each total of k. On a chain of 40000 nodes this is about 800 million steps.

### Optimal

Let `s` be the total from the top to the current node. A path ending here has total k when it starts right after an ancestor whose top total is `s - k`. Keep a map from top total to how many times it appears on the current path, with 0 present once. Add the count of `s - k`, insert `s`, visit the children, then remove `s`. An explicit stack with a "leave" marker does this without deep recursion, in O(n).

## Writing The Solution

Read the input, call `countPaths`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-cricket-score-paths-ad-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: not removing a total when leaving a node, which counts paths across two branches.

**A path sum is a difference of two prefix sums.**

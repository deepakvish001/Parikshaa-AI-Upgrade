## Problem

**For each set of broken cables, find the farthest station still connected to `v`.**

```text
Input   Output
5 3     12
1 2 3   12
2 3 4   12
2 4 2
4 5 6
3 0
3 1 1
5 1 1
```

Cutting cable 1 removes only station 1, so station 3 and station 5 are still 12 apart.

## Understand The Problem

- The reports do not change the tree for later reports.
- The robot's part is one connected piece of the tree.
- The sum of all `k` is small, though `q` is large.

> **Note:** So the work for one report may grow with `k`, but not with `n`.

## Coming Up With The Solution

### Example 1: nested cuts

Take a path 1-2-3-4-5 rooted at 1, and a robot at 3. Cut the cables above 2 and above 5. The part starts at station 2, since that is the nearest cut above 3, and it loses station 5. It is stations 2, 3 and 4.

**Why this example?** One cut picks the top of the part and the other makes a hole in it.

### Brute force

Search from `v` for every report: 400 million steps.

### Optimal

Root the tree and number the stations in depth-first order, so a subtree is a range. Call the lower end of a broken cable a cut. The nearest cut that is an ancestor of `v` (or the root) is the top. Its range, minus the ranges of the cuts inside it, leaves at most `k + 1` ranges; go through the cuts in order and skip nested ones. A known fact: in any set of vertices, one end of its longest path is farthest from any vertex `v`. So a segment tree stores these two ends for each block, built from six candidate pairs of its halves. For a report, check `v` against both ends of every block and take the maximum. Distances come from depths and the lowest common ancestor.

## Writing The Solution

Read the input, call `farthestAfterCuts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cut-cables-farthest-working-st-run]]

The time complexity is O((n + Σk log n) log n) and the extra space is O(n log n).

Common mistake: forgetting that cuts can be nested, or taking the highest cut above `v`.

**Removing edges from a tree is removing ranges from its walk order.**

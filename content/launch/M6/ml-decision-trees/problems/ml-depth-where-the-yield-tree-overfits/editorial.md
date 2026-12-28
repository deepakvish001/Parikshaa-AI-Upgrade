## Problem

**Work out the training error and the new farms' error of the tree cut at each depth, and pick the best depth for new farms.**

```text
Input           Output
1               118.000000 54.666667 4.666667
5 1 3 2         50.000000 5.000000 90.000000
0 50 1 2 30     1
-1 0 -1 -1 20
0 80 4 3 35
-1 0 -1 -1 50
-1 0 -1 -1 30
40 22
70 31
90 47
60 36
95 38
```

The new farms' errors are 50, 5 and 90, so depth 1 is best, though the training error falls all the way to 4.666667.

## Understand The Problem

- A farm that reaches a leaf early keeps that leaf's value for all larger depths.
- $D$ belongs to the tree, not to the farms: a depth counts even if nobody walks there.
- The best depth comes from the new farms only.

> **Note:** With the training means as values, each step deeper can only lower the training error. That is why it can never tell you where to stop.

## Coming Up With The Solution

### Example 1: a short walk

A farm goes root 30, then 35, then a leaf 30, and its true yield is 36. Its squared errors for depths 0, 1, 2 are 36, 1, 36. At depth 3 it is still on the leaf, so the error stays 36.

**Why this example?** One farm already shows both parts: the walk goes on from where it was, and a leaf holds it.

### Brute force

Walk every farm from the root again for each depth. For a tree of depth 200 that is about 100 times the needed work.

### Optimal

Keep an array with the present node of each farm. Read `value[node]`, note the error, then move all farms one level with array indexing; farms on a leaf stay. Follow the nodes of the tree's levels at the same time to know when to stop. One walk gives all depths.

## Writing The Solution

Read the input, call `errors_by_depth`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + m) · D + nodes) and the extra space is O(n + m + nodes).

Common mistake: Letting a leaf's `-1` be used as an index. NumPy reads it as the last node and gives no error, only wrong numbers.

**The training error says how well the tree remembers; only unseen farms say how deep it should be.**

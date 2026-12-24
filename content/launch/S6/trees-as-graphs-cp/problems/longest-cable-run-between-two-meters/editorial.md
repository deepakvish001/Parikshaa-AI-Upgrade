## Problem

**Find the longest route whose two ends are both meter boxes.**

```text
Input    Output
6 3      10
1 4 5
1 2 3
2 3 20
2 4 4
2 5 6
5 6 50
```

Only joints 1, 4 and 5 count. Their routes are 7, 9 and 10 m. The longer routes to joints 3 and 6 are not allowed.

## Understand The Problem

- Ends must be meter joints; the middle may be anything.
- Lengths are added in metres.
- There is exactly one route between two joints.

> **Note:** The two-walk idea still works when we look only at marked joints as ends.

## Coming Up With The Solution

### Example 1: a long branch with no meter

Take a line 1-2-3-4 with lengths 2, 2 and 50, and meters at 1 and 3. The route 1-3 is 4 m. The route to joint 4 is 54 m but joint 4 has no meter, so the answer is 4.

**Why this example?** It shows why the ordinary longest path gives a wrong answer here.

### Brute force

Walk the tree from every meter and record the largest distance to another meter. With 40000 meters that is over a billion steps.

### Optimal

Start at any meter and compute all distances. Pick the farthest meter `A`. Compute distances from `A` and take the largest distance to a meter. This works because for marked nodes in a tree, the farthest marked node from any start is an end of a longest marked pair.

## Writing The Solution

Read the input, call `longestRun`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-cable-run-between-two-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: taking the farthest joint in the first walk even when it has no meter.

**Restrict the two-walk method to the nodes that may be ends.**

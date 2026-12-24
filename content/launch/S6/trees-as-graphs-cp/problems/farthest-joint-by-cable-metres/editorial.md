## Problem

**Find the joint with the longest route in metres from the transformer.**

```text
Input    Output
6 1      5 41
1 2 5
2 3 5
1 4 40
4 5 1
2 6 30
```

From joint 1, joint 4 is 40 m away and joint 5 is 1 m further, at 41 m. Joint 6 is 35 m and joint 3 is 10 m.

## Understand The Problem

- `w` is the length of one cable.
- A route is the sum of lengths along it.
- Ties go to the smaller joint number.

> **Note:** In a tree there is only one route to each joint, so no shortest-route search is needed.

## Coming Up With The Solution

### Example 1: few long cables against many short ones

Take cables 1-2 of 3 m, 2-3 of 3 m and 1-4 of 5 m, with the transformer at 1. Joint 3 is 6 m away through two cables, joint 4 is 5 m through one. The answer is joint 3 at 6 m.

**Why this example?** It shows that neither the number of cables nor the longest single cable decides; the sum does.

### Brute force

Sweep the whole cable list again and again until every joint has a distance. A long line can need one sweep per joint, about n squared steps.

### Optimal

Root the tree at `s` and visit in breadth-first order. A child's distance is its parent's distance plus the cable length. Compare each new distance with the best, and on equal distance keep the smaller number.

## Writing The Solution

Read the input, call `farthestJoint`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:farthest-joint-by-cable-metres-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: counting cables instead of adding metres.

**In a tree, weighted depth is a running sum from the root.**

## Problem

**Rebuild the pipes from two logs and give both ends of every joint's part.**

```text
Input       Output
5           4 1
4 1 3 5 2   2 2
4 1 2 5 3   4 2
            4 4
            5 2
```

The repair log ends with 3, so 3 is the main joint. In the walking log its part is everything, from 4 to 2.

## Understand The Problem

- The walking log is left, joint, right.
- The repair log is left, right, joint.
- The part of a joint is one unbroken piece of the walking log, and you need its two ends.

> **Note:** The repair log is also a safe order for calculation, because children come first.

## Coming Up With The Solution

### Example 1: a joint with only one side

Walking 2 1 3 and repair 2 3 1. The main joint is 1. Joint 2 is left of it and joint 3 right. Joint 2 gives 2 2, joint 3 gives 3 3, and joint 1 takes its first end from 2 and its last end from 3, so 2 3.

**Why this example?** It shows that each end comes from one side only.

### Brute force

Cut both logs at the main joint and solve each side. Searching and copying take about n steps per level, so a long line costs about n squared.

### Optimal

Read the repair log from the back, which gives joint, right, left, and use a stack with the walking log read backwards to link children. Then read the repair log forwards. The first end of a joint is the first end of its left child, or itself. The last end works the same way with the right child.

## Writing The Solution

Read the input, call `jointEnds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pipe-logs-end-taps-of-every-jo-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: taking the child itself as the end. The end is at the bottom of that side, not one step down.

**A parent's ends come directly from its children's ends.**

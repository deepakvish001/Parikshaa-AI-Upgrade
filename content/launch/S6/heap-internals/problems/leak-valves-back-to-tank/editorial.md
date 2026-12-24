## Problem

**List the points from the leak at `k` back to the tank at point `1`.**

```text
Input   Output
13      13 6 3 1
```

Point 13 is fed by point 6, point 6 by point 3, and point 3 by the tank. So the walk is 13, 6, 3, 1.

## Understand The Problem

- The number of a point tells you where it sits, so no list of pipes is needed.
- The list starts with `k` itself and ends with `1`.
- For `k = 1` the list has only the tank.

> **Note:** Point `p` feeds `2p` and `2p + 1`. Turn this around: both of these points have `p` above them.

## Coming Up With The Solution

### Example 1: a right pipe and then a left pipe

Take k = 22. Half of 22 is 11. Half of 11, rounded down, is 5. Half of 5 is 2, and half of 2 is 1. The list is 22, 11, 5, 2, 1. Five valves are shut.

**Why this example?** The walk passes through even and odd numbers. It shows that one rule, rounded-down halving, works for both kinds of pipe.

### Brute force

Another way is to write k in binary and read every prefix as a number. It gives the same points, but it needs string work that is easy to get wrong.

### Optimal

Since `2p // 2` and `(2p + 1) // 2` are both `p`, the point above `k` is `k // 2`. Add `k` to the list, halve it, and repeat while it is at least 1. A billion points need only about 30 steps.

## Writing The Solution

Read the input, call `valvePath`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:leak-valves-back-to-tank-run]]

The time complexity is O(log k) and the extra space is O(log k).

Common mistake: stopping at `k > 1`, which leaves out the tank. Another is using `(k - 1) // 2`, which belongs to numbering that starts at 0.

**In a complete binary tree the numbers themselves are the links.**

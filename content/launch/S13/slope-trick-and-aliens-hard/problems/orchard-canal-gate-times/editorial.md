## Problem

**Pick opening minutes on a tree of gates so that the waits are allowed and the wishes are missed as little as possible.**

```text
Input           Output
5               10
10 14 5 20 13
1 2 5
1 1 4
2 1 3
2 0 2
```

Gates 1 and 2 get their wishes. Gates 3, 4 and 5 miss theirs by 6, 3 and 1, which gives 10.

## Understand The Problem

- Only the difference between a gate and its parent is limited.
- Minutes may be negative, so there is always a valid choice.
- We want the total, not the minutes.

> **Note:** Because `parent[i] < i`, going from gate `n` down to 2 meets every child before its parent.

## Coming Up With The Solution

### Example 1: two children that disagree

The river gate wishes 5. Two children open together with it and wish 0 and 9. The first child gives `|x - 0|`, the second `|x - 9|`. Any `x` from 0 to 9 costs 9 for both, and `x = 5` pleases the river gate. The total is 9.

**Why this example?** Each child alone has loss 0. The 9 appears only when the two functions are added, so joining heaps without comparing misses it.

### Brute force

A table with a row of minutes for every gate. The minutes cover millions of values, far too many for 40000 gates.

### Optimal

The loss of a subtree is a convex function of its gate's minute. Keep its bend points in two heaps with a lazy shift each. Going to the parent shifts the left points by `high` and the right points by `low`, both towards earlier minutes. To add two functions, take the points of the smaller one. Each point is a hinge: push it on its side, and pass the top of the other side across if the order breaks. The rise of the minimum is added to the answer.

## Writing The Solution

Read the input, call `leastShift`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:orchard-canal-gate-times-run]]

The time complexity is O(n log^2 n) and the extra space is O(n).

Common mistake: melting the heaps side by side. The lowest points of two children are at different places.

**To add convex functions, add the hinges of the smaller one.**

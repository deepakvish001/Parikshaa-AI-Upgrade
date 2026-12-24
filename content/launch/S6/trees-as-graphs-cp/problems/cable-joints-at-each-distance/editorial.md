## Problem

**Count the joints at 0, 1, 2 and more cable pieces from the substation.**

```text
Input   Output
6 2     1 2 3
1 2
2 3
3 4
3 5
1 6
```

The substation is joint 2. Its cables go to 1 and 3. One step further are joint 6 from joint 1, and joints 4 and 5 from joint 3.

## Understand The Problem

- Distance is counted in cable pieces, not in metres.
- The starting joint is `s`, which changes from test to test.
- The counts add up to `n`.

> **Note:** There is only one route to each joint, so its ring is fixed.

## Coming Up With The Solution

### Example 1: a fork two steps out

Take 5 joints with cables 1-2, 2-3, 3-4, 3-5 and the substation at joint 1. Joint 2 is in ring 1, joint 3 in ring 2, and joints 4 and 5 in ring 3. The answer is `1 1 1 2`.

**Why this example?** The ring grows along a line first and then holds two joints, so both cases show.

### Brute force

For each ring number in turn, sweep all cables and mark the next ring. A long straight cable needs a sweep for every joint, about n squared steps.

### Optimal

Root the network at `s`. Visit joints in breadth-first order, so a parent always comes before its children. Set `ring[child] = ring[parent] + 1` and increase the count of that ring.

## Writing The Solution

Read the input, call `ringSizes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cable-joints-at-each-distance-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: rooting at joint 1 out of habit.

**Depth is measured from the root you choose, so choose it from the question.**

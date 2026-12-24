## Problem

**Choose points at least 3 pipes apart so the total litres is as large as possible.**

```text
Input               Output
7                   21
10 9 8 7 -1 -1 12
```

The points with 9 and 12 lie on different sides, 3 pipes apart, so both can be chosen for 21.

## Understand The Problem

- Distance is the number of pipes on the way.
- A child is 1 pipe away; a grandchild or a sibling is 2.
- Only chosen points count.

> **Note:** Two children of one point clash even though no pipe joins them directly.

## Coming Up With The Solution

### Example 1: two good siblings

Take `1 9 9`. The two 9s are 2 pipes apart, so only one is allowed. With the top that is still too close. The best is 9.

**Why this example?** Skipping every other level would wrongly give 18.

### Brute force

Try every set of points and check every pair. The sets double with each point, so only very small villages work.

### Optimal

What matters above a point is how close the nearest chosen point is below it: at 0, at 1, or at 2 or more. Keep a best total for each. `take` uses both children in the free state. `child` has exactly one child taken, and the other child in any state but taken. `free` lets each child be in the child or free state. Leaves get `child` as impossible. The answer is the largest of the three at the top.

## Writing The Solution

Read the input, call `mostWater`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:best-borewells-three-pipes-apa-run]]

The time complexity is O(n) and the extra space is O(h), h is the height.

Common mistake: choosing two children together, since only parent and child were checked.

**Make the state as wide as the distance rule.**

## Problem

**For each day, find the deepest point that has at least m of the complaint points at or below it.**

```text
Input         Output
7 2           2
1 1 2 2 3 3   1
3 2 4 5 6
3 3 4 5 6
```

In depth-first order the complaints are 4, 5, 6. The windows of two are (4, 5) meeting at point 2 and (5, 6) meeting at point 1. Point 2 is deeper.

## Understand The Problem

- A point covers itself and everything fed through it.
- Depth is counted in lines from point 1.
- The complaint points of one day are all different.

> **Note:** The covering points that are equally deep have separate subtrees, so the tie rule only needs a number comparison.

## Coming Up With The Solution

### Example 1: two groups under different switches

Let point 1 feed 2 and 3, point 2 feed 4 and 5, and point 3 feed 6. Complaints come from 4, 5 and 6 with m = 2. In depth-first order they are 4, 5, 6. The window (4, 5) gives point 2, the window (5, 6) gives point 1, so the answer is 2.

**Why this example?** Only neighbours in the depth-first order can give a deep meeting point.

### Brute force

Count the complaints under every point for every day. With 40000 points and 20000 days this is 800 million steps.

### Optimal

The points below any switch form one unbroken block in depth-first order. If a switch covers at least m complaints, m of them that are next to each other in the sorted list lie in its block. Their lowest common ancestor is at or below the switch and covers all m. That ancestor equals the ancestor of the first and last of the window. So the best answer is the deepest over all windows of m. Get the order from subtree sizes, without recursion.

## Writing The Solution

Read the input, call `deepestSwitch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:deepest-switch-with-m-complain-run]]

The time complexity is O((n + K log K) log n), K is the total number of complaints and the extra space is O(n log n).

Common mistake: sorting the complaint points by their own numbers.

**A subtree is a range in tree order, so choose m from a sorted list by a window.**

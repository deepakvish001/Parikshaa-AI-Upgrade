## Problem

**For each plan of two extra cables, count the original cables whose single cut still splits the network.**

```text
Input     Output
7 7 4     0
1 2       0
2 3       4
3 1       2
3 4
4 5
5 6
5 7
1 6 4 7
1 6 6 7
1 2 3 3
4 1 5 4
```

Plan 1 covers all four risky cables with two paths that share 4-5. Without adding that shared cable back you would get -1.

## Understand The Problem

- Each plan starts again from the original cables.
- Twin cables are never risky.
- A backup from a box to itself does nothing.

> **Note:** The new cables themselves are not counted.

## Coming Up With The Solution

### Example 1: a plain line of boxes

Take boxes 1 to 5 in a line, 4 risky cables. A plan adds 1-3 and 2-4. The first path holds cables 1-2 and 2-3, the second 2-3 and 3-4. They share 2-3, so the union has 3 cables and 1 stays risky.

**Why this example?** The two paths overlap, which is the only hard part of the count.

### Brute force

For every plan cut each cable in turn and search the network. That is about 20000 times 30000 searches, hopeless.

### Optimal

One DFS finds the bridges. Squeeze the safe groups into points and the bridges form a tree. A new cable `a-b` creates a loop through every bridge on the tree path from a to b, so those become safe. No tree is even built: the distance is the number of bridges on the DFS-tree path, found with a lowest common ancestor. With `d1` and `d2` as the two path lengths, the common part of two tree paths is half of `d1 + d2 - min(d(a,c) + d(b,d), d(a,d) + d(b,c))`, or 0 if that is negative. The answer is bridges minus `d1` minus `d2` plus the common part.

## Writing The Solution

Read the input, call `stillRisky`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-backup-cables-risky-cables-run]]

The time complexity is O((n + m) + q log n) and the extra space is O(n + m).

Common mistake: skipping the parent box instead of the parent cable, which calls twin cables risky.

**New edges kill the bridges on tree paths, so count the union of the paths.**

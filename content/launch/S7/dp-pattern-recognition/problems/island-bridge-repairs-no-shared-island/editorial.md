## Problem

**Choose bridges with no shared island so that the total saving is largest.**

```text
Input   Output
5       11
1 2 5
2 3 8
3 4 6
4 5 2
```

In the chain with savings 5, 8, 6, 2 the best pair is 5 and 6, which gives 11.

## Understand The Problem

- Each island can be an end of at most one repaired bridge.
- The islands form a tree, so there are no loops.
- Choosing nothing is allowed, but savings are positive.

> **Note:** Once a bridge to a child is chosen, both the island and that child are busy.

## Coming Up With The Solution

### Example 1: one island with three neighbours

Island 1 joins 2, 3 and 4 with savings 2, 7 and 4. Every pair of bridges shares island 1, so only the bridge of 7 is taken.

**Why this example?** It shows the rule that stops you from adding up all child bridges.

### Brute force

Try every set of bridges and check the islands. There are 2^39999 sets.

### Optimal

Hang the tree from island 1. Let `free` be the best inside the part under `u` when `u` is not used. It is the sum of the children's best values. `u` may also take one child bridge `v`, which changes `best[v]` into `free[v] + s`. Take the largest such gain, if positive. Visit islands in reverse walking order, so no deep recursion is needed.

## Writing The Solution

Read the input, call `bestRepairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:island-bridge-repairs-no-share-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: picking the largest bridge first. It may block two bridges that are better together.

**On a tree, ask each node whether it is already used.**

## Problem

**Flip booths branch by branch and count the groups of open booths in a branch.**

```text
Input     Output
5 5       1
11111     1
1 1 2 2   0
2 1       0
1 2
2 1
2 2
2 4
```

All five booths are one group. After village 2's branch flips, only 1 and 3 are open, so the whole district has 1 group and the branch of 2 has none.

## Understand The Problem

- A flip changes every booth of the branch, not only `v`.
- A question counts only villages and roads inside the branch.
- Shut villages break groups apart.

> **Note:** The road from `v` to its parent is outside the branch of `v`.

## Coming Up With The Solution

### Example 1: a line of three

Villages 1-2-3 in a line, all open: 3 booths and 2 open roads give 3 - 2 = 1 group. Flip village 2's branch: only 1 is open, 1 booth and 0 open roads give 1 group.

**Why this example?** The road between 1 and 2 has one end flipped, so it must be worked out again.

### Brute force

Flip and count village by village. 50000 requests on 50000 villages is 2.5 billion steps.

### Optimal

The open villages of a branch form a forest, so groups are booths minus roads with both ends open. Number villages in preorder and store each road at its lower village. A flip swaps booths with shut booths and open roads with shut roads, which a lazy segment tree does. Only the road above `v` had one end flipped, so recompute that one leaf.

## Writing The Solution

Read the input, call `boothGroups`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:branch-orders-flip-village-boo-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: leaving the road above `v` swapped as if its parent had flipped too.

**In a forest, count pieces as points minus links.**

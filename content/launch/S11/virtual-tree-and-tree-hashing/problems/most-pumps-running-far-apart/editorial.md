## Problem

**For each night, choose as many listed pumps as possible with every two chosen at least d metres apart.**

```text
Input           Output
6 2             3
1 2 2           1
2 3 2
3 4 2
4 5 2
3 6 1
5 4 1 2 4 5 6
5 9 1 2 4 5 6
```

In night 1 pumps 1, 5 and 6 are pairwise 5 or more apart. Pumps 2 and 4 are too close to 6 or to 5, so a fourth pump does not fit. In night 2 no pair is 9 apart.

## Understand The Problem

- `d` changes from night to night.
- Distance is measured along tracks, and unlisted junctions only add length.
- A pair exactly `d` apart is allowed.

> **Note:** Taking pumps in any simple order can block two good ones with one bad one.

## Coming Up With The Solution

### Example 1: two branches at one meeting point

Junction 1 has branches of length 3, 4, 8 and 8, each ending in a pump, and `d` is 10. The two long branches fit together (16). The short ones conflict with each other (7). Keeping the farther of the short ones, at 4, it is still 12 from a long one, so three pumps run.

**Why this example?** The pump far from the meeting point leaves more room, so it is the one worth keeping.

### Brute force

Try every set of listed pumps. With 30000 pumps that is impossible.

### Optimal

Root the tree. A subtree matters to the outside only through its chosen pump nearest to the top, and a pump farther from the top is never worse. Greedy from the bottom is therefore right: take every pump, and when two chosen pumps meet at a node with distances that add to less than `d`, drop the nearer one. So each node keeps one number: the smallest distance among the survivors. A new branch with value `r` conflicts only with that smallest one, because if `r` fits with it, it fits with all. On a conflict subtract one and keep the larger of the two; otherwise keep the smaller. Run this on the small tree of listed junctions and lowest common ancestors, adding path lengths on its edges.

## Writing The Solution

Read the input, call `mostSpread`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:most-pumps-running-far-apart-run]]

The time complexity is O((n + Σk) log n) and the extra space is O(n log n).

Common mistake: after a conflict keeping the smaller distance, as if the nearer pump had survived.

**In a greedy on a tree, keep the choice that reaches the parent least.**

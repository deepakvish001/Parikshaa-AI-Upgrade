## Problem

**For each party, count connected village pairs when its roads are closed.**

```text
Input   Output
4 3 2   3
1 2 1   1
2 3 2
3 4 2
```

In sample 1 closing party 1 leaves a chain of 3 villages with 3 pairs, and closing party 2 leaves a single road.

## Understand The Problem

- Only one party is closed at a time.
- A party may have no road; then its count is for the full graph.
- Pairs are counted once.

> **Note:** A normal DSU cannot delete roads, so avoid deleting: only ever add and undo.

## Coming Up With The Solution

### Example 1: three parties in a row

With parties 1, 2, 3: first join the roads of party 3, then solve parties 1 and 2 by joining party 2 (answer for 1), undo, join party 1 (answer for 2). Undo all, join parties 1 and 2, and the answer for party 3 is ready.

**Why this example?** Each road is added only about log k times.

### Brute force

Rebuild the groups for every party: k · (n + m), far too slow for 30000 parties.

### Optimal

`solve(lo, hi)` assumes every road of a party outside `[lo, hi]` is joined. Join the right half and solve the left, undo, then join the left and solve the right. A leaf is one party, and the current pair count is its answer. Union by size keeps trees shallow, and each merge is saved on a stack so it can be undone.

## Writing The Solution

Read the input, call `openPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:party-strike-villages-still-re-run]]

The time complexity is O(m log k log n) and the extra space is O(n + m + k).

Common mistake: using path compression, which changes parents that the undo does not know about.

**When deleting is hard, arrange the work so you only add and undo.**

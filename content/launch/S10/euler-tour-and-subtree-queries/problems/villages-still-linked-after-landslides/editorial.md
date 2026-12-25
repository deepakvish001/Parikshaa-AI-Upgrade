## Problem

**For each day, count the villages that still reach the town after the listed roads break.**

```text
Input       Output
6 2         3
1 1 2 2 3   4
2 4 2
2 6 5
```

On day 1 villages 4 and 2 are listed. The subtree of 2 holds 2, 4 and 5 and already contains 4, so 3 villages are cut off and 3 remain. On day 2 the subtrees of 6 and 5 are separate single villages, so 4 remain.

## Understand The Problem

- `parent[v]` is the village above `v`; the town is village 1.
- A broken road above `v` cuts off `v` and everything below it.
- Every day starts with all roads repaired.

> **Note:** A listed village may lie below another listed one. It must not be counted twice.

## Coming Up With The Solution

### Example 1: one broken road inside another

Take the path 1, 2, 3 and a second child 4 of village 1. Break the roads above 3 and above 2. The part below 2 is {2, 3}, which already holds 3. So 2 villages are cut off, and villages 1 and 4 remain.

**Why this example?** The two listed villages are on one line down from the town, which is the case that naive adding gets wrong.

### Brute force

Search from the town every day and never cross a broken road. With 50000 days on 50000 villages this is about 2.5 billion steps.

### Optimal

A depth first order gives every subtree one block of positions, from its own position for as many places as its size. Two such blocks are either nested or disjoint. So sort the listed blocks by start, keep the end of the last counted block, and add a size only when the block starts at or after that end.

## Writing The Solution

Read the input, call `linkedCounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:villages-still-linked-after-la-run]]

The time complexity is O(n + K log K), K is the sum of all k and the extra space is O(n).

Common mistake: comparing with the previous listed village instead of the last counted one. A third village may still be inside the big block.

**A subtree is a range, and ranges of subtrees never cross.**

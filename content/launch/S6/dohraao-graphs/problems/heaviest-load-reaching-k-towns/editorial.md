## Problem

**For each town and count k, find the heaviest load that still reaches k towns.**

```text
Input   Output
4 4 3   9
1 2 9   4
2 3 4   7
3 4 7
1 3 2
1 2
1 3
3 2
```

The road of limit 9 joins towns 1 and 2, then limit 7 joins 3 and 4, then limit 4 joins the two pairs. So the three answers are 9, 4 and 7.

## Understand The Problem

- A load `L` may use exactly the roads with limit at least `L`.
- A lighter load can use more roads, never fewer.
- The answer is always the limit of some road, or `-1`.

> **Note:** All questions share the same order of merges, so the roads are processed only once.

## Coming Up With The Solution

### Example 1: two pairs joined by a weak bridge

Take roads 1-2 with 10, 3-4 with 8 and 2-3 with 3. For town 3 and k = 2 the group reaches size 2 at limit 8. For k = 4 it must wait for the bridge of limit 3. The answers are 8 and 3.

**Why this example?** The same town gives different answers as k grows.

### Brute force

For every question, try limits from high to low and search each time. With 20000 questions and roads this is hopeless.

### Optimal

Sort roads by limit, highest first. When a road joins two groups, make a new tree node above both, and store the size of the new group and this limit. Going up from a town, sizes only grow and limits only fall. So jump up in powers of two while the size stays below `k`; the parent of the last node holds the answer.

## Writing The Solution

Read the input, call `heaviestLoads`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:heaviest-load-reaching-k-towns-run]]

The time complexity is O((m + n + q) log n) and the extra space is O(n log n).

Common mistake: adding the roads from the weakest upward, which answers a different question.

**A record of merges in order can be read back as a tree and searched.**

## Problem

**Order the jobs, respecting what must come first, so that the weighted finish times add up to the least.**

```text
Input    Output
4        57
1 5 0
1 10 1
2 4 0
4 2 0
```

Job 2 is very valuable, so job 1 and job 2 form a block that goes first.

## Understand The Problem

- `p[i] = 0` means the job can start at any time.
- Every finish time counts, so long jobs delay everything after them.
- Each job has at most one job in front of it, so the rules form a forest.

> **Note:** Picking the best ready job is not enough, because a poor job may guard a great one.

## Coming Up With The Solution

### Example 1: a dull job hiding a bright one

Take job A (10 minutes, weight 1), job B after A (1 minute, weight 100) and job C (5 minutes, weight 30). The order A B C loses 10 + 1100 + 480 = 1590. C A B loses 150 + 15 + 1600 = 1765.

**Why this example?** The ready job with the best ratio is C, but taking it first is worse.

### Brute force

DP over the set of finished jobs takes 2^n states, fine only for about 20 jobs.

### Optimal

Take the block with the largest W/T. It has a parent block (or the start). By an exchange argument there is a best order where it follows that parent at once, so merge them: add `T[parent] · W[block]`, then sum T and W. Keep blocks in a max-heap, skip stale entries, and use union-find to find a job's block.

## Writing The Solution

Read the input, call `minWaiting`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tailor-lining-before-blouse-wa-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: choosing among ready jobs only, or using the ratio of a whole subtree.

**When the best item is locked, glue it to its lock instead of choosing it.**

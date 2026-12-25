## Problem

**Count the ways to cut the queue into batches that obey the rule of their first job and of their last job.**

```text
Input     Output
4         6
1 2 1 1
4 4 4 4
```

A batch that starts at job 2 needs at least 2 jobs. The other jobs may stand alone, so 6 cuts are left.

## Understand The Problem

- `a[i]` matters only when job `i` opens a batch.
- `b[i]` matters only when job `i` closes a batch.
- The count can be 0, and it can be huge, so we take it modulo a prime.

> **Note:** The two rules look at two different ends of a batch. That is what lets us handle them one at a time.

## Coming Up With The Solution

### Example 1: three jobs with one heavy opener

Take `a = 1, 3, 1` and `b = 3, 3, 3`. A batch from job 2 would need 3 jobs, which do not exist. So job 2 never opens a batch. The cuts left are `[123]` and `[12][3]`.

**Why this example?** One cut point never becomes usable. A plain window over all earlier values would count it by mistake.

### Brute force

Try all sets of cuts, which is 2 to the power n. Even the simple DP over all earlier cut points needs about 1.8 billion steps at 60000 jobs.

### Optimal

Let `ways[i]` count the first `i` jobs. The last batch starts after some cut `j`. It needs `j ≥ i − b[i]`, a range, and `i ≥ j + a[j+1]`, a starting time. The starting time depends only on `j`. So put `j` in a waiting list for that time. When `i` gets there, add `ways[j]` to a Fenwick tree. Then `ways[i]` is one range sum. A cut point is never removed, because a batch only gets longer.

## Writing The Solution

Read the input, call `countBatchings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:press-batches-first-and-last-j-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: adding `ways[j]` to the tree as soon as it is known, which ignores the minimum.

**When a candidate becomes valid at a fixed time, add it at that time.**

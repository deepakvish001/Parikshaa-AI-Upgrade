## Problem

**For each question find the highest mark at which k tents of width w still fit in the stretch.**

```text
Input         Output
6 2 4         7
5 6 2 7 7 1   5
1 6 1         2
1 6 2         -1
2 6 2
2 3 2
```

In the first question the two spots of height 7 hold one tent, so the answer is 7.

## Understand The Problem

- `w` is fixed, only `l`, `r`, `k` change.
- Tents do not overlap, but they may touch or leave gaps.
- The mark is the lowest spot under any tent.

> **Note:** Raising the mark only removes good spots, so the number of tents never grows. That is what allows binary search.

## Coming Up With The Solution

### Example 1: two runs

With `w = 2` and heights 3 3 3 1 3 3, the mark 3 gives runs of 3 and 2 spots, so 1 + 1 = 2 tents. The mark 1 gives one run of 6, so 3 tents.

**Why this example?** A run of 3 holds only one tent, and the leftover spot cannot help the other run.

### Brute force

For each question try marks and walk over the stretch. With 10000 questions of length 30000 this is billions of steps.

### Optimal

For a fixed mark, the tents are the sum of run length divided by `w`, rounded down. Two halves join if each stores its front run, its back run and the tents of the runs strictly inside: the only new run is back of the left plus front of the right, and it is counted only when neither half is completely good. Insert spots from the highest to the lowest in a persistent tree, one version after each distinct height. A question collects the O(log n) nodes of its stretch from left to right, carrying the open run, and binary searches the first version with at least `k` tents.

## Writing The Solution

Read the input, call `highestMarks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tent-blocks-highest-ground-mar-run]]

The time complexity is O((n + q · log n) · log n) and the extra space is O(n log n).

Common mistake: dividing the two halves of a middle run by `w` separately.

**Run summaries plus persistence answer "for which threshold" on any range.**

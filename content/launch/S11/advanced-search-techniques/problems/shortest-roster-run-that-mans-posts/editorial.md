## Problem

**Find the shortest block of consecutive officers that can man all posts, and the earliest such start.**

```text
Input       Output
5 2         2 3
9 1 4 7 2
3 6
```

The posts need 3 and 6. Officers 3 and 4 have 4 and 7, so 4 takes the post needing 3 and 7 takes the other.

## Understand The Problem

- `s` is the roster in its fixed order; you cannot reorder or skip the block's shape.
- Extra officers inside the block are allowed.
- Positions are counted from 1.

> **Note:** Adding officers never hurts, so the shortest block for each end only moves forward.

## Coming Up With The Solution

### Example 1: the middle post matters

Posts need `2, 5, 8` and the officers are `9, 2, 2, 6`. The first three have only one officer with 5 or more, but two posts need it. The block of all four works.

**Why this example?** The easiest and hardest posts both look fine, yet the middle level fails.

### Brute force

For every start grow the block and try to assign officers each time. With 50000 officers that is billions of blocks.

### Optimal

Sort the posts. A block works exactly when, for every post `j` in this order, the officers with fitness at least `need[j]` are at least `m - j`. Keep `able - (m - j)` for every `j`. An officer with fitness `x` adds 1 to all posts with `need <= x`, which is a prefix. A segment tree adds to a prefix and gives the global minimum. Slide two pointers: add on the right, and while the minimum is not negative record the block and remove from the left.

## Writing The Solution

Read the input, call `shortestRun`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shortest-roster-run-that-mans-run]]

The time complexity is O((n + m) log m) and the extra space is O(n + m).

Common mistake: checking only that there are enough officers in total and one strong one.

**Hall's condition on sorted requirements is a prefix add and a minimum.**

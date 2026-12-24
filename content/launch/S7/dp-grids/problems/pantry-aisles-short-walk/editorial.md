## Problem

**Find the best total walk through the aisles with a limit on each aisle.**

```text
Input   Output
2 2 1   3
1 5
2 -3
```

With 2 shelves, she either steps right on the top shelf and collects 1 + 5 - 3 = 3, or goes down first and collects 0. So the answer is 3.

## Understand The Problem

- In each aisle the cook takes every jar between her entering and leaving shelf.
- The walk in one aisle is at most `k` shelves, up or down.
- She starts top of the first aisle and ends at the bottom of the last.

> **Note:** Spoiled jars have negative values and cannot be skipped if they lie on the way.

## Coming Up With The Solution

### Example 1: a short climb that collects a rich aisle

With one rich aisle in the middle, she may enter it low and climb to its top jars, but only if the climb is at most `k`. If `k` is small she takes only a piece of it.

**Why this example?** It shows both directions matter, and that the limit changes the answer.

### Brute force

For every aisle try every entering and leaving shelf and add the jars between. With long aisles this is far too slow.

### Optimal

Let `run` be the running sum of an aisle. Walking down from shelf `r` to shelf `s` collects `run[s+1] - run[r]`, so the value at `s` is `run[s+1]` plus the largest `best[r] - run[r]` over `r` from `s-k` to `s`. Walking up is the mirror case. Both are maxima over a window that slides, so a deque that keeps its candidates in falling order gives each one in constant time. Two passes per aisle are enough.

## Writing The Solution

Read the input, call `bestGather`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pantry-aisles-short-walk-run]]

The time complexity is O(n · m) and the extra space is O(n).

Common mistake: letting the cook walk as far as she likes, or forgetting the upward direction.

**A best over the last k places is a sliding window maximum.**

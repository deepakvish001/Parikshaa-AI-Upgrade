## Problem

**Move at most three flags so that the highest minus the lowest height is as small as possible.**

```text
Input           Output
6               3
3 9 1 20 4 15
```

Sorted, the heights are 1, 3, 4, 9, 15, 20. Removing the three largest leaves 1 to 4, which gives 3. The other three splits give 6, 11 and 11.

## Understand The Problem

- A moved flag may be put anywhere, so it can be hidden between the flags that stay.
- The answer depends only on the flags that do not move.
- With 4 flags or fewer the answer is 0.

> **Note:** Moving fewer than three flags never helps, so always use all three moves.

## Coming Up With The Solution

### Example 1: one flag far below and two far above

Take 7 heights -30, 5, 6, 7, 8, 40, 41. The splits (bottom, top) give: (0,3) 8 - (-30) = 38, (1,2) 8 - 5 = 3, (2,1) 40 - 6 = 34, (3,0) 41 - 7 = 34. The answer is 3.

**Why this example?** The best split uses both ends, so trying one end only would miss it.

### Brute force

Choose three flags out of n in every possible way and measure the rest. For 50000 flags there are about 2·10^13 choices.

### Optimal

Moving a flag is the same as deleting it. To shrink the spread you must delete the lowest or highest flags, since deleting a middle flag changes nothing. So after sorting, delete `k` from the bottom and `3 - k` from the top, for `k` from 0 to 3, and keep the smallest `b[n-4+k] - b[k]`. Sorting costs `O(n log n)`.

## Writing The Solution

Read the input, call `narrowestGap`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-dandiya-flags-three-ch-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: deciding one flag at a time, or removing from only one side. A difference of two heights also needs 64 bits.

**When only the ends matter, sort and try every way of cutting the ends.**

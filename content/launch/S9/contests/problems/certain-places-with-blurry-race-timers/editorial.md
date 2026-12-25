## Problem

**Count the sprinters whose finishing place is the same whatever their true times are.**

```text
Input   Output
4       2
16 1
10 1
30 3
15 2
```

The ranges 13 to 17 and 15 to 17 overlap, so their order is open. The ranges 9 to 11 and 27 to 33 are alone, which gives 2.

## Understand The Problem

- Each sprinter is a closed range from `t - e` to `t + e`.
- A shared point allows a tie or either order, so the place can change.
- Left ends can be negative.

> **Note:** If a range shares no point with any other, every other sprinter is surely faster or surely slower.

## Coming Up With The Solution

### Example 1: a long range that hides behind a short one

Take ranges 1 to 20, 3 to 4, 8 to 9 and 25 to 26. The farthest right end after the first range is 20, so 3 to 4 and 8 to 9 are not alone, although they do not meet each other. Only 25 to 26 starts after 20, so the answer is 1.

**Why this example?** The range 8 to 9 looks alone if you compare it only with its neighbour.

### Brute force

Compare every pair of ranges and keep the sprinters with no overlap. With 40000 sprinters this is about 1.6 billion comparisons, too slow.

### Optimal

Sort by left end. The ranges before the current one all start earlier, so one of them overlaps it exactly when their largest right end reaches its left end. The ranges after it start later, and the first of them starts soonest, so only the next left end matters on that side.

## Writing The Solution

Read the input, call `certainPlaces`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:certain-places-with-blurry-rac-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Comparing with only the previous range, or using `<=` so that touching ranges count as separate.

**After sorting by left end, a running maximum of right ends remembers everything on the left.**

## Problem

**Measure the set of positions whose total cost is at most `budget`.**

```text
Input    Output
3 18     11.000000000
0 1 2
10 2 2
5 10 1
```

The first bay is free from -1 to 1, the second from 8 to 12, the third from -5 to 15. The cost reaches 18 exactly at -1 and at 10, so the length is 11.

## Understand The Problem

- `reach[i]` is free distance; only the part beyond it costs money.
- The answer is a length, not a position.
- `-1` means no position is affordable; a single point gives `0`.

> **Note:** The budget can be 10^15, so use 64-bit integers.

## Coming Up With The Solution

### Example 1: two bays with rate 1

Put bays at 0 and 6 with no free cable and rate 1, and budget 10. Between 0 and 6 the cost is always 6. Left of 0 it grows by 2 per metre, so it reaches 10 at -2. Right of 6 it reaches 10 at 8. The length is 10.

**Why this example?** The cost has a flat bottom. A search for the two ends must not stop inside it.

### Brute force

Walk over every unit piece of the aisle and add its cheap part. With millions of metres and 5·10^4 bays this is far too slow.

### Optimal

Each bay cost is convex: flat in the middle, rising on both sides. So the sum is convex and the cheap positions are one interval. All bends are at whole numbers. First find the lowest whole point by comparing `cost(m)` with `cost(m + 1)`. If it costs too much, print -1. On each side, binary search the last whole point that is affordable, then add the fraction `(budget - a) / (b - a)` from the straight line to the next point. Outside all bends the slope is the sum of rates.

## Writing The Solution

Read the input, call `goodStretch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:trolley-spots-within-fuel-budg-run]]

The time complexity is O(n · log C), C is the coordinate range and the extra space is O(n).

Common mistake: binary searching an end over the whole line without a point inside, although the check is not monotone there.

**For a convex cost, find the bottom first; both walls are then monotone.**

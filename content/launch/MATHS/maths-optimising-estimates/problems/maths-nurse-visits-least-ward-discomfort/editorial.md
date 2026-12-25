## Problem

**Share `B` visits so that the sum of `a · r · r` over the wards is smallest.**

```text
Input   Output
3 4     14
3 1 2
3 4 2
```

With 4 visits the best is 2, 1 and 1. Then 1, 3 and 1 patients wait, and the total is 3 + 9 + 2 = 14.

## Understand The Problem

- One visit lowers the waiting number of one ward by 1.
- The discomfort grows with the square, so long queues hurt more.
- Unused visits are allowed, and no ward can go below 0.

> **Note:** `B` can be 10^10, so giving visits one by one is too slow.

## Coming Up With The Solution

### Example 1: one ward, step by step

A ward with weight 2 and 4 patients costs 32, 18, 8, 2, 0 as visits arrive. The gains are 14, 10, 6, 2. Each gain is 4 smaller than the one before.

**Why this example?** Falling gains are what make the greedy choice safe.

### Brute force

Try every split of the visits with dynamic programming. It is fine for tiny wards only.

### Optimal

With `r` waiting, a visit gains `a(2r − 1)`. Inside a ward the gains fall, so the answer takes the `B` largest gains of all wards together. Binary search the smallest `g` with at most `B` gains of `g` or more. In one ward those visits stop when `m = ceil(g/a) // 2` patients remain, capped at `d`. The next smaller level `g − 1` has more than the leftover visits, so each leftover visit gains exactly `g − 1`. The total is the sum of `a · m · m` minus `(B − used) · (g − 1)`. When all patients fit, `g` is 1 and nothing is subtracted.

## Writing The Solution

Read the input, call `leastDiscomfort`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-nurse-visits-least-ward-run]]

The time complexity is O(n log(a · d)) and the extra space is O(n).

Common mistake: forgetting the leftover visits that tie at the last gain, or serving the heaviest ward completely first.

**With convex costs, equalise the next gain everywhere.**

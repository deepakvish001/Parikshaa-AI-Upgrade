## Problem

**Count the milestones that lie inside at least one circle.**

```text
Input    Output
5 12     12
2 3 5
7 4 5
12 2 2
5 9 4
1 0 1
```

Speakers 1, 2, 3 and 5 reach the road and cover 0..10 and 12, which is 12 milestones.

## Understand The Problem

- A speaker far from the road covers nothing.
- Milestones are only the whole points from 0 to L.
- Points on the circle count.

> **Note:** The values reach 10^18, so use 64-bit integers, and BigInt in JavaScript.

## Coming Up With The Solution

### Example 1: two overlapping speakers

Take L = 20, a speaker at (5, 6) with range 10 and one at (14, 0) with range 2. The first has room 100 − 36 = 64, so h = 8 and it covers 0..13 after clipping. The second covers 12..16. The union is 0..16, which is 17 milestones, not 19.

**Why this example?** It shows the clipping at the start of the road and the overlap that must be counted once.

### Brute force

Test every milestone against every speaker: up to 2·10^13 tests, far too slow.

### Optimal

A point x on the road hears speaker i when `(x − x_i)^2 ≤ r_i^2 − y_i^2`. If the right side is negative, there is nothing. Otherwise h is the integer square root, and the speaker covers `x_i − h` to `x_i + h`. Clip to 0..L. Sort the stretches by left end and keep the last covered milestone. For each stretch add only the part beyond it.

## Writing The Solution

Read the input, call `heardPosts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:milestones-that-hear-campaign-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: trusting a floating point square root. For r = 10^9 and y = 1 it answers 10^9, but the true value is one less.

**When the answer counts whole points, find the ends with integers only.**

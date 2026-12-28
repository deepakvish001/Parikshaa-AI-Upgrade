## Problem

**Find the one number to take off all points so that a single lesson jumps about the least, and say how much it helps.**

```text
Input   Output
1       7.00000000 24.50000000 0.00000000
1 2
1
0 0
10 4
```

Without a par score the two lessons point opposite ways and V is 24.5. With par 7 the points become 3 and -3, both lessons are the same, and V is 0.

## Understand The Problem

- One par score serves all marks; you may not choose one a mark.
- The shares are inside both means, and a share of 0 is allowed.
- With one throw there is nothing to learn, so all three numbers are 0.

> **Note:** The mean lesson does not change, because the chances always add up to 1: what one throw gains, the others lose.

## Coming Up With The Solution

### Example 1: two throws, one rare

Chances 0.8 and 0.2, points 1 and 6. The squared sizes are 2 · 0.04 = 0.08 and 2 · 0.64 = 1.28. The weights are 0.8 · 0.08 = 0.064 and 0.2 · 1.28 = 0.256. The par score is (0.064 · 1 + 0.256 · 6) / 0.32 = 5, while the plain mean is 2.

**Why this example?** It shows the par score sitting near the points of the rare throw, whose lessons are the largest.

### Brute force

Build all `m · k` lessons with their `k` entries and get V for several par scores. That is `m · k · k` work for each par score tried: 3 million here.

### Optimal

The row of a lesson is (picked minus chance) times the points left. Its squared size without the points is `q` = (1 - p) squared plus the squares of the other chances. So V is the mean of `q` times (r - b) squared, minus a number without `b`. The slope is zero when `b` is the mean of `r · q` over the mean of `q`. The mean lesson of a mark is `w · p · (r - average)`; sum its squares.

## Writing The Solution

Read the input, call `quietest`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m k) and the extra space is O(m k).

Common mistake: Taking the mean of the points. It is a good par score, but the lowest V needs the weights `q`.

**Weigh the points by how loudly each throw teaches.**

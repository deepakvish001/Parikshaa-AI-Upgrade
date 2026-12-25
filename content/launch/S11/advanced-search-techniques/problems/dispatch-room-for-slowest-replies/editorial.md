## Problem

**Choose the kilometre where the sum of the k slowest reply times is smallest.**

```text
Input   Output
3 1     2 4
0 2 0
6 1 0
2 1 0
```

With `k = 1` only the slowest reply counts. Station 1 has weight 2 and station 2 is at kilometre 6. Their reply times `2x` and `6 - x` are equal at `x = 2`.

## Understand The Problem

- `p`, `w` and `c` give each station's place, seconds per kilometre and fixed delay.
- `k` says how many of the slowest replies are added.
- On a flat bottom the smallest `x` is printed.

> **Note:** The score never goes down when you move outside all the stations, so search only between them.

## Coming Up With The Solution

### Example 1: two equal stations

Stations at 0 and 8, weight 1, no delay, `k = 2`. The score is `x + (8 - x) = 8` for every `x` from 0 to 8. The smallest such `x` is 0.

**Why this example?** The bottom is flat, so it shows why the tie must move the search left.

### Brute force

Compute the score at every kilometre. The highway can be 2000000 km long and each score costs a sort of 40000 numbers, which is far too slow.

### Optimal

Each reply time is convex in `x`. The sum of the `k` largest is the maximum over all groups of `k` stations of their total, and a maximum of convex functions is convex. So the differences `score(m + 1) - score(m)` only grow. Binary search for the first `m` where this difference is not negative.

## Writing The Solution

Read the input, call `bestDispatch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:dispatch-room-for-slowest-repl-run]]

The time complexity is O(n log n · log R) and the extra space is O(n).

Common mistake: trying only station kilometres. The minimum is often where two reply lines cross.

**Top-k of convex is convex, and convex on integers means binary search on the slope.**

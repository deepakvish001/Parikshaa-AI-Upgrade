## Problem

**Choose a place for the van every day, within the nightly drive limits, so that the weighted distance to the rallies is smallest.**

```text
Input       Output
5           7
0 5
10 1 -2 3
4 2 -2 3
4 1 -2 3
4 3 -2 3
```

The first rally is heavy, so the van starts at 0 and then drives as far as it can, 3, and then stays at 4. Only day 2 costs 7.

## Understand The Problem

- The drive limit is on the change between two days.
- A negative `lo` or `hi` means driving back.
- The start is free.

> **Note:** The best place today depends on rallies that come later.

## Coming Up With The Solution

### Example 1: a heavy second day

Rallies (0, weight 1) and (10, weight 5) with a drive from -2 to 2. Standing at 10 on day 2 and at 8 on day 1 costs 8. Standing at 0 first would cost 5 · 8 = 40.

**Why this example?** It shows that following today's rally is wrong.

### Brute force

Keep the best cost for every place. Places spread over hundreds of millions of kilometres, so this cannot work.

### Optimal

Let g(x) be the best cost ending at x. It is convex and piecewise linear. A night turns it into the minimum of g over a window, which shifts break points left of the minimum by lo and right of it by hi. Keep the two sides in heaps with a shift each. Adding w·|x - a| moves at most w units of weight across the minimum, and each move adds weight times gap to the answer.

## Writing The Solution

Read the input, call `leastLoss`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:campaign-van-bounded-night-dri-run]]

The time complexity is O(n · w · log n) and the extra space is O(n).

Common mistake: moving only one break point when the weight reaches past several.

**A convex cost with a moving window is two heaps and two shifts.**

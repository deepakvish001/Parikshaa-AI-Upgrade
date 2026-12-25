## Problem

**Choose a print run for every day, changing slowly, so that the total loss is the smallest.**

```text
Input    Output
4 2 3    20
4 5 1
10 5 1
9 2 2
1 1 4
```

The run goes 8, 10, 7, 4. It prints early so that day 2 is matched, then falls by 3 a day, and the loss is 20.

## Understand The Problem

- The limits apply between neighbouring days only; day one is free.
- Short and extra copies can have very different prices.
- The loss can pass 32 bits.

> **Note:** Following today's demand is tempting, but a big day later can make today's choice worse.

## Coming Up With The Solution

### Example 1: a frozen machine

Take demands 1, 1 and 9 with `up = down = 0` and equal prices of 1. The same run `h` is used on all days. At `h = 1` the loss is 8. At `h = 2` it is 1 + 1 + 7 = 9. So the middle value 1 wins.

**Why this example?** With no movement, the answer is a weighted middle of the demands, which the heaps also find.

### Brute force

A table over all print runs has a million entries per day, far too slow for 40000 days.

### Optimal

Let `f(h)` be the best loss with `h` copies today. It starts convex and stays convex: a window minimum keeps convexity, and so does adding a V shape. Store the points where the slope changes, each with how much it changes, in a max-heap for the falling side and a min-heap for the rising side. The new day allows yesterday's value in a window, so the falling side moves left by `down` and the rising side right by `up`; one shift number per heap does this. Then add `e` on the right of `a`: push `a` to the left heap and move weight `e` from its top to the right heap, adding the distance to the loss. Do the mirror step for `s`.

## Writing The Solution

Read the input, call `smallestLoss`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:newspaper-print-run-with-slow-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: moving only one breakpoint when the new weight is larger than it.

**A convex DP is just the list of places where its slope changes.**

## Problem

**Put every lot on one of two scales so that all are on time and the later scale stops as early as possible.**

```text
Input     Output
4         6
2 3 3 3
4 4 9 9
```

The first two lots go on different scales, giving loads 2 and 3. The two later lots then make loads 5 and 6, and 11 minutes cannot be split better.

## Understand The Problem

- On one scale, earliest cut-off first is the best order.
- After the first few lots in cut-off order, the two loads add to a known total.
- The answer is the larger of the two loads at the end.

> **Note:** One number, the load of the first scale, is enough to describe a partial plan.

## Coming Up With The Solution

### Example 1: a greedy that fails

Take lots of 2, 3 and 5 minutes with cut-offs 5, 5 and 6. Putting the next lot on the lighter scale gives loads 2 and 3, and then the 5 minute lot fits nowhere. Putting 2 and 3 on the same scale gives loads 5 and 5, and all are on time.

**Why this example?** It shows that an early choice must be kept open.

### Brute force

Trying both scales for every lot takes 2^500 plans, far beyond any limit.

### Optimal

Sort the lots by cut-off. Keep every possible load `x` of the first scale; the second has `total - x`. For a new lot of `d` minutes and cut-off `c`, the first scale may take it if `x + d` is at most `c`, and the second if `total - x + d` is at most `c`. This is a subset-sum over at most 50000 loads for 500 lots. At the end take the smallest `max(x, total - x)`.

## Writing The Solution

Read the input, call `finishBoth`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-scales-and-every-cutoff-run]]

The time complexity is O(n · S), S is the sum of all d and the extra space is O(S).

Common mistake: giving each lot to the less busy scale at once. A later long lot may need the other split.

**With deadlines, sort first; then the knapsack only needs one load.**

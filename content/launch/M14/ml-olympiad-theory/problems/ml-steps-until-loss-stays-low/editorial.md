## Problem

**Count the steps until the worst loss is low for good, for given step sizes and for the best one.**

```text
Input           Output
2               1
2 3 0.5         3 1 -1
8 2             1
0.2 0.15 0.25   2 4 -1
1 3 0.2
2
0.25 0.9 1
```

With 0.2 both directions shrink by 0.36 a step, and the steep one starts at 4, so it needs 3 steps. The smaller step 0.15 treats the steep one better and needs only 1.

## Understand The Problem

- The worst start puts everything on one direction, because the loss is a weighted mean of the squares.
- A direction with h/2 at most eps is quiet: it needs no step, but it must not grow.
- An eta times h of exactly 2 keeps a loss for ever, above 2 it grows.

> **Note:** This is why warm-up and curvature matter: one steep direction sets the largest step, and the flat ones pay for it with time.

## Coming Up With The Solution

### Example 1: three directions

Take h = 9, 1 and 0.12, eps 0.05, eta 0.1. The starts are 4.5, 0.5 and 0.06. The first falls by 0.01 a step: 1 step. The second falls by 0.81: 11 steps. The third falls by 0.976 and needs 8.

**Why this example?** The middle direction is the last one, although it is neither the steepest nor the flattest.

### Brute force

Simulate step by step. With counts over a billion this never ends.

### Optimal

Direction i has the loss h/2 times r^(2k) with r = |1 - eta h|, so it needs k at least ln(h / 2eps) / (-2 ln r), and the largest such number rounded up is the count. For the best step fix k: direction i accepts r up to t = (2eps / h)^(1/2k), so eta lies from (1 - t)/h to (1 + t)/h. A step size exists when the largest left end is not past the smallest right end. As every t grows with k, halving on k is exact. For slow directions take ln r as log1p(-eta h) and 1 - t as -expm1(ln t), or the last digits of a huge count are lost.

## Writing The Solution

Read the input, call `steps_until_low`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n q + n log K) and the extra space is O(n q).

Common mistake: Using 2 / (smallest + largest) for the best step. It balances the shrink factors, but the directions do not start with the same loss.

**Split into directions, solve each one alone, and let the slowest speak.**

## Problem

**Find the cheapest heights that keep every rise, and the price of each rule.**

```text
Input             Output
1                 1.000000000 2.000000000 3.000000000 9.000000000
4                 0.000000000 3.000000000 0.000000000
1.0 5.0 2.0 9.0
1.0 1.0 3.0 1.0
1.0 1.0 1.0
```

Without the rises the row is 1, 4, 0, 6. Steps 1 and 2 fall, so they meet at (4 + 3 · 0) / 4 = 1. That is not below 1, so all fits. With the rises back the heights are 1, 2, 3, 9.

## Understand The Problem

- Steps in one block keep the asked rise exactly between them.
- A price is about the cost with its factor of one half.
- Between two blocks the price is 0, even when both have the same height.

> **Note:** The prices are the proof. Heights that keep the rules, prices that are not negative, 0 where there is room, and forces that cancel: no cheaper staircase exists.

## Coming Up With The Solution

### Example 1: three steps

y = 2, 5, 1, all weights 1, rises 0. The first two are fine. Then 1 is below 5: they join at 3. The block before is 2, which is below 3, so we stop. x = 2, 3, 3. The running sum of y - x is 0, 2, 0, so the prices are 0 and 2.

**Why this example?** One join with one look back shows the whole loop.

### Brute force

For step `i`, take the largest over all starts and the smallest over all ends of the weighted mean of the stretch. This is right but needs a mean for every stretch and step. With 25,000 steps the 300 million stretches alone are far too many.

### Optimal

Take from each step the rises before it. The cost stays the same and the rule becomes "never fall". If two neighbours fall, the best row gives them one height, so they become one block with their weighted mean and total weight. A lower mean may now break the rule with the block before, so go on joining backwards. Each step is joined at most once, so the time is linear. For the prices, set the slope for step `i` to 0: `w (x - y) + p[i] - p[i - 1] = 0`. So `p[i]` is the sum of `w (y - x)` up to `i`.

## Writing The Solution

Read the input, call `fix_stairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Joining once and moving on. The new mean is lower, so the blocks before it must be checked again.

**Take away the rises, join what falls, and read the prices from a running sum.**

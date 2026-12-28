## Problem

**Weigh the picture price and the code price of several models with several weights and tell which model is best each time.**

```text
Input         Output
1             -0.69314718 -2.12692801
2 1 1 1 2     1 0.12692801
1.000         0 0.69314718
0.000
0.000
0.000
2.000
2.000
0.000
0.000 1.000
```

Run 1 draws better but its code costs 2 nats. That is worth it only when the code is free, so the winner changes from run 1 to run 0.

## Understand The Problem

- Both prices are summed over their own axis and then averaged over the photos.
- The ELBO always uses weight 1, so it does not move with beta.
- Equal losses go to the lowest run number.

> **Note:** Losses with different betas are not comparable with each other. The ELBO is one common scale for all runs.

## Coming Up With The Solution

### Example 1: one pixel, two weights

A pixel of brightness 1 gets the score -2. The price is 0 + 2 + log(1 + e^-2) = 2.1269. A code with mean 1 and log variance 0 costs 0.5. With beta 4 the loss is 4.1269, and the ELBO is -2.6269.

**Why this example?** The score is on the wrong side, which is exactly where the price grows in a straight line.

### Brute force

For each beta, add up all pixels and all code numbers of every run again. With 50 betas the same work is done 50 times.

### Optimal

Use log p = -log(1 + e^-l) and log(1 - p) = -l - log(1 + e^-l). The price of a pixel becomes max(l, 0) - l x + log(1 + e^-|l|), where the exponent is never positive. Add over the pixels, average over the photos, and do the same with the code price. Each run is now two numbers. One broadcast gives all losses, a table of betas by runs, and the first loss close enough to the smallest wins.

## Writing The Solution

Read the input, call `weigh_runs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(R n (d + k) + R b) and the extra space is O(R n (d + k)).

Common mistake: Averaging over pixels but adding over code numbers. It is the same as using a beta that is `d` times larger, without saying so.

**Go from the score straight to the log, and keep the two prices apart until beta arrives.**

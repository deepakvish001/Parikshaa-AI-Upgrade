## Problem

**For each pair of histograms find the beliefs that make the inspector's score largest, that score, and the distance between the two.**

```text
Input   Output
1       0.750000 0.500000 0.000000
2 3     -0.908909 0.488562
3 1 0   0.500000 0.500000 0.500000
1 1 2   -1.386294 0.000000
1 1 2
2 2 4
```

In workshop 1 bin 1 holds 0.75 of the real prints and 0.25 of the fakes, so the best belief is 0.75 / (0.75 + 0.25) = 0.75.

## Understand The Problem

- The input holds counts; each row must be divided by its own total.
- A share of 0 removes its term, even when the logarithm is minus infinity.
- A bin empty on both sides gets 0.5 and adds nothing to the score.

> **Note:** The value is never above 0, and never below -log 4 = -1.386294 for the best inspector.

## Coming Up With The Solution

### Example 1: two bins of ink

Real counts 9 and 1, fake counts 2 and 2. The shares are 0.9, 0.1 and 0.5, 0.5. The best beliefs are 0.9 / 1.4 = 0.642857 and 0.1 / 0.6 = 0.166667. The value is 0.9 log 0.642857 + 0.5 log 0.357143 + 0.1 log 0.166667 + 0.5 log 0.833333 = -1.182796. Then J = (1.386294 - 1.182796) / 2 = 0.101749 and the distance is 0.318982.

**Why this example?** The totals differ, so using the counts as they are would give a wrong belief in both bins.

### Brute force

Loop over the bins, skip the terms whose share is 0, and add the definitions term by term. It is right, and good for checking the short way below.

### Optimal

Each bin is a question of its own. The slope of `p log d + q log(1 - d)` is `p/d - q/(1 - d)`, and it is zero at `d = p / (p + q)`. Put this back into V: every logarithm differs from the one in J by `log 2`, and the shares sum to 2, so `V = 2J - log 4`. The distance needs no second pass over the bins.

## Writing The Solution

Read the input, call `best_inspector`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(w K) and the extra space is O(w K).

Common mistake: Letting `0 * log 0` run. NumPy answers `nan`, and one such bin spoils the whole sum.

**The best critic's score measures how far apart the two heaps are.**

## Problem

**Use side numbers with known averages to correct a noisy mean, with the weights that leave the least spread.**

```text
Input   Output
1       11.80000000 0.01538462
4 1     1.60000000
7
10 6
14 8
16 10
20 12
```

The side number has mean 9 against a true 7, and its best weight is 32 / 20 = 1.6. So the mean 15 becomes 15 - 1.6 × 2 = 11.8.

## Understand The Problem

- Any fixed weights keep the true average of the score, because each correction has true average 0.
- The weights are chosen together, not one by one.
- The true averages `m` move the mean but never change the weights or the spread.

> **Note:** If 0.25 of the spread is left, these runs are about as good as four times as many plain runs.

## Coming Up With The Solution

### Example 1: a three-run evening

Scores 2, 5, 5 and dice totals 1, 2, 3 with true average 1. The centred values are -2, 1, 1 and -1, 0, 1. The weight is (2 + 0 + 1) / 2 = 1.5. The dice mean 2 is 1 too high, so the answer is 4 - 1.5 = 2.5. The spread falls from 6 to 1.5, so 0.25 is left.

**Why this example?** It is small enough to check by hand, and the fit is not perfect.

### Brute force

Set up the `k` conditions for the smallest spread with exact fractions and eliminate. It is right, but fractions grow very long with 12,000 runs.

### Optimal

The mean of the corrected scores drops out of the spread, so centre the scores and every column. Then the spread is the squared length of `yc - xc b`, a least squares problem. A solver based on singular values also gives the shortest `b` when columns repeat. Rounding can leave dust like 1e-17 in a column that never changes, so set it to zero first.

## Writing The Solution

Read the input, call `pull_guess`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n k^2) and the extra space is O(n k).

Common mistake: Fitting on `x - m` without centring. The weights then try to explain the average score too.

**Known luck can be measured, so it can be taken back.**

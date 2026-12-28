## Problem

**For every penalty give squared bias, variance and total error, give the noise of the scale, and name the penalty with the smallest total.**

```text
Input     Output
1         2.000000000 1
2 2 2 2   20.000000000 16.000000000 38.000000000
200 290   122.000000000 0.000000000 124.000000000
208 298
190 310
190 310
200 300
204 300
```

The scale has noise 2. Penalty 1 has squared bias 20 and variance 16, and penalty 2 has 122 and 0. The totals 38 and 124 are the sums with the noise.

## Understand The Problem

- The bias is squared for each mango before the mean over the mangoes.
- The variance is taken over the models, one mango at a time.
- The noise is the same for all penalties, so it never changes which one is best.

> **Note:** A stronger penalty makes the models agree more, so the variance falls, while the squared bias grows. The best penalty is where the sum is lowest.

## Coming Up With The Solution

### Example 1: one mango

Guesses 10 and 14, readings 15 and 17. The mean guess is 12 and the mean reading 16, so squared bias is 16, variance 4, noise 1. The pairs give 25, 49, 1 and 9, with mean 21. That is 16 + 4 + 1.

**Why this example?** Four pairs are few enough to check that the split is exact and not just close.

### Brute force

Compare each guess with each reading. With 5 penalties, 2,000 models, 5,000 readings and 10 mangoes that is 500 million pairs, and an array for all of them does not fit in memory.

### Optimal

Write a guess minus a reading as three steps: guess to mean guess, mean guess to mean reading, mean reading to reading. Squared and added over all pairs, the mixed products vanish, because distances from a mean add up to 0. Three squares stay: variance, squared bias and noise. Each needs only means along one axis.

## Writing The Solution

Read the input, call `split_error`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(K B n + R n) and the extra space is O(K B n + R n).

Common mistake: Dividing by `B - 1`. That is a good guess for the spread of all possible models, but the three parts then no longer add up to the total.

**Bias is what all models get wrong together, variance is what they do not agree on.**

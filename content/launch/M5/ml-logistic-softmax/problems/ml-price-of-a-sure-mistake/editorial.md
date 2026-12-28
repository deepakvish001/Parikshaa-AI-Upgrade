## Problem

**Give each model the weighted average of its prices, where a price is minus the log of the chance given to what really happened.**

```text
Input           Output
1               0.277438580 1.536303919
3 2 3.00 1.00
1 0 0
2.000 -1.000
-1.000 0.000
0.000 3.000
```

Model 1 pays 0.126928 with weight 3, and 0.313262 and 0.693147 with weight 1. The sum 1.387193 over the total weight 5 is 0.277439.

## Understand The Problem

- The weight belongs to the day, so it is the same for all models.
- For a sure and wrong guess the price is about the size of the score.
- Doubling both weights changes nothing, because the average divides by their sum.

> **Note:** A model that is always 99 percent sure and wrong once in ten days can end behind a model that says 80 percent every time.

## Coming Up With The Solution

### Example 1: one sure mistake

Two rainy days, weights 1. A model gives the scores 3 and -50. The first price is 0.048587, the second is 50. The average is about 25.02. With a chance pushed up to 1e-15 the second price would be 34.54 for a score of -50, and also for -5000.

**Why this example?** The pushed chance looks harmless, but it hides how bad the worst guess was.

### Brute force

One guess at a time takes 60,000 steps at the limits, each with two or three calls. It is right as long as the formula is chosen by the sign of the score.

### Optimal

Put the chance into the logarithm. On a rainy day the price becomes $\log(1 + e^{-z})$, on a dry day $\log(1 + e^{z})$. So give each day a side, +1 or -1, as a column of shape `(n, 1)`, and the whole table is `np.logaddexp(0, -side * z)`. The day weights form a list of length $n$; its product with the table adds down the days for every model at once. Divide by the sum of the weights, after a check that it is not 0.

## Writing The Solution

Read the input, call `guess_prices`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n m) and the extra space is O(n m).

Common mistake: Leaving `rained` with shape `(n,)` next to a table of shape `(n, m)`. It fails, or worse, for $n = m$ it quietly compares days with models.

**Loss from the score, not from the chance; average by weight, not by count.**

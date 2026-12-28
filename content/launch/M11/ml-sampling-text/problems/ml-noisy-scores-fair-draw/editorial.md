## Problem

**Shake each score with a given random number, take the k highest in every round, and measure how fair the first places are.**

```text
Input                        Output
1                            1 0
3 2 2                        2 0
1.00 0.00 2.00               0.409969
0.500000 0.900000 0.100000
0.300000 0.200000 0.600000
```

In round 1 the noise lifts word 1 from 0 to 2.250, above all others; in round 2 the best word stays on top with 2.672. The largest gap, 0.410, belongs to word 1.

## Understand The Problem

- Each row of `u` is one round and each column one word.
- Taking the highest `k` can never give the same word twice.
- The gap looks only at first places; it shrinks slowly as the rounds grow.

> **Note:** The second word of a round is a fair draw from the words that are left, and so on. Dropping a drawn word and scaling the rest gives the same chances.

## Coming Up With The Solution

### Example 1: two words, one round

Scores 1 and 0 with `u` 0.3 and 0.8. For 0.3, `-ln 0.3` is 1.204 and its negative logarithm is -0.186, so the first word gets 0.814. For 0.8 the noise is 1.500, so the second word gets 1.500 and wins, although its softmax chance is only 0.269. The gap of this one round is 1 - 0.269 = 0.731.

**Why this example?** It shows that a weak word can win, and that one round says little about fairness.

### Brute force

Look for the highest value `k` times in each round. When `k` is as large as `n`, a round costs `n` times `n` steps.

### Optimal

Make the noise for the whole table at once and add the scores; they line up with the columns by themselves. Set the noise to minus infinity where `u` is 0. Sort each row by the negative value with a stable sort, so equal values stay in id order, and cut the first `k` columns. Count the first column for the shares, and subtract the best score before `exp`.

## Writing The Solution

Read the input, call `noisy_draws`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d * n log n) and the extra space is O(d * n).

Common mistake: Using `-ln u` alone. That noise is random too, but the word with the highest score then wins with another chance than the softmax gives it.

**The right noise turns a draw into a simple search for the highest value.**

## Problem

**Alternate between guessing which bird called on each morning and setting the rates from those guesses.**

```text
Input                Output
1                    0.751576 0.248424 0.500000
2 1 0.60 0.40 0.50
8 2
10 10
```

The two mornings mirror each other, so the shares are 0.919294 and 0.080706, and the new rates 0.751576 and 0.248424 mirror each other too.

## Understand The Problem

- All three new values come from the same shares; none of them uses another new value.
- The rates pool calls, so a long morning counts more. The mix $q$ counts mornings.
- The clip keeps the logs of the next round finite.

> **Note:** Swapping the first guesses of the two birds swaps the answer. The method finds two groups; it does not know their names.

## Coming Up With The Solution

### Example 1: one round by hand

Rates 0.8 and 0.4, mix 0.5. A morning with 2 long calls out of 2 gives 0.64 against 0.16, so the share is 0.8. A morning with 0 out of 1 gives 0.2 against 0.6, so the share is 0.25. Pooled for A: 1.6 long calls out of 1.6 + 0.25 = 1.85, so the new rate is 0.864865. The mix is (0.8 + 0.25) / 2 = 0.525.

**Why this example?** The mornings have different lengths, so the pooled rate and the average of rates (0.761905) differ.

### Brute force

Go morning by morning with logs in plain Python. For 20,000 mornings and 100 rounds that is two million fractions, each with several logs: a few seconds.

### Optimal

The log of the ratio of both parts is the log odds of the mix, plus the long calls times one number, plus the short calls times another. That is one line of array work. The logistic function turns it into the share, and the opposite sign gives the other bird's share without losing small values. Dot products give the pooled counts.

## Writing The Solution

Read the input, call `learn_two_birds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · rounds) and the extra space is O(n).

Common mistake: Giving each morning fully to the likelier bird. That is a different method, and near-even mornings pull the rates too far apart.

**Share out the mornings by likelihood, then count calls as if the shares were real.**

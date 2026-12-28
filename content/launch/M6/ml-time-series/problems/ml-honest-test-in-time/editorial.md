## Problem

**Replay the past from several days, score four simple rules with a scale from the known days, and name the best one.**

```text
Input                     Output
1                         1 1.7500000 0.7500000 1.5000000 2.6250000
8 2 4 2 2
10 20 14 24 16 30 18 28
```

Rule 1 has the scores 1 and 0.5, so 0.75 in the end. The other three stay above 1, and rule 1 wins.

## Understand The Problem

- A shuffled test would let a rule learn from the future. Here the known days always come first.
- The scale has no unit, so rounds and even cinemas can be compared.
- A scale of 0 cannot be divided by; that round is dropped for every rule.

> **Note:** Rule 1 can still score above 1: its guesses are tested on new days, while the scale describes old ones.

## Coming Up With The Solution

### Example 1: a round at day 3

Tickets 6, 10, 8, 14, 10 with season 1, first 3, ahead 2. The known steps are 4 and 2, so the scale is 3. The mean of 6, 10, 8 is 8, so rule 2 errs by 6 and 2, on average 4, and scores 4 / 3 = 1.33. Rule 3 climbs 1 a day: it says 9 and 10, errs by 5 and 0, and scores 2.5 / 3 = 0.83.

**Why this example?** It shows that the big step from 8 to 14 is not in the scale, because it was still hidden.

### Brute force

Work out mean and scale again in every round. With 50,000 rounds that is over a billion additions.

### Optimal

Both numbers are sums over a start of the series, so two running sums give them for all rounds. Then build a table with day number `e + j` in row `e` and column `j`. The true values and the guesses follow by indexing, the mean along a row is a round's error, and dividing by the scales gives all scores.

## Writing The Solution

Read the input, call `honest_test`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + rounds · ahead) and the extra space is O(n + rounds · ahead).

Common mistake: Going back one season from each guessed day. When `ahead` is longer than the season, that day is hidden too, and the rule looks better than it can ever be.

**Before you trust a score, ask for every number in it: was it known on that evening?**

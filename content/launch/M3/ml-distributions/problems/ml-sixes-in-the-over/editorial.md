## Problem

**Give the chance of exactly k and of at least k successes in n independent tries.**

```text
Input      Output
1          0.421875 0.683594
4 0.25 3   0.046875 0.050781
1 3 5      0.000000 0.000000
```

The five chances for 4 balls are 81, 108, 54, 12 and 1, all over 256. Exactly one is 108/256 and at least three is 12 + 1 = 13 over 256.

## Understand The Problem

- "At least k" includes k itself, so at least 0 is always 1.
- A count above `n` is allowed in the question and gets 0.
- `p` may be exactly 0 or 1.

> **Note:** This is the binomial distribution. Its mean is np and its variance is np(1 - p).

## Coming Up With The Solution

### Example 1: two balls

With n = 2 and p = 0.3: no six 0.49, one six 2 x 0.3 x 0.7 = 0.42, two sixes 0.09. From the top: at least two 0.09, at least one 0.51, at least zero 1.

**Why this example?** The sums from the top show how one pass answers every "at least" question.

### Brute force

Bowl the balls one by one and update the chance of every count. It is right for every n, but takes about n^2 / 2 steps: 12.5 million for one long session.

### Optimal

Take logs. A running sum of log 1, log 2, ... gives the log of each factorial, so the log of each chance is a short sum of normal numbers. Its exponential is never too large. One running sum from the top end gives "at least" for all counts.

## Writing The Solution

Read the input, call `six_chances`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + m) and the extra space is O(n).

Common mistake: Multiplying a huge number of orders by a tiny power. The first does not fit in a float, or the second becomes 0, long before the product is formed.

**Add logs, take the exponential last, and treat the sure cases on their own.**

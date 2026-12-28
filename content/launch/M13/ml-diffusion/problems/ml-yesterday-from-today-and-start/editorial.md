## Problem

**Find the mean and variance of the photo one day earlier when today's photo and the clean photo are both known.**

```text
Input       Output
1           0.651993
2 1 2       1.420265781e-01 -1.951741
0.19 0.36   -0.300000
2           0.000000000e+00 -1.951741
1.0
0.5
1
0.7
-0.3
```

After day 1 the noise amount is 0.19, after day 2 it is 0.4816. The variance is 0.36 times 0.19 / 0.4816 = 0.142027.

## Understand The Problem

- The noise amount after day t is 1 minus the product of all $1 - \beta$ up to t.
- On day 1 nothing is unknown, so the variance is 0.
- The safe log variance on day 1 is borrowed from day 2.

> **Note:** The weights of $x_0$ and $x_t$ do not add up to 1, because the photo also shrinks from day to day.

## Coming Up With The Solution

### Example 1: one grain, two days

Betas 0.5 and 0.5, start 2, today 1, day 2. The noise amounts are 0.5 and 0.75. Both weights are 0.7071 times 0.5 / 0.75 = 0.4714, so the mean is 0.9428 + 0.4714 = 1.4142. The variance is 0.5 times 0.5 / 0.75 = 0.3333.

**Why this example?** Equal betas make both clues count the same, so the numbers are easy to check.

### Brute force

For each photo walk through its days and add the precisions of the two clues. With 2,000 photos and 1,000 days that is two million slow steps.

### Optimal

The start says yesterday is near $x_0$ times the root of the share left, with the noise amount as variance. Today says it is near $x_t$ divided by $\sqrt{1 - \beta_t}$. Multiplying the two curves gives one curve with a closed form. Make its weights for all days at once, then pick each photo's day. Work with sums of logs, because 1 minus a number near 1 throws digits away.

## Writing The Solution

Read the input, call `yesterday`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T + N · D) and the extra space is O(T + N · D).

Common mistake: Writing `1 - cumprod(1 - betas)`. For a beta of $10^{-12}$ only about four digits of it are right.

**Two clues, one curve; and never subtract two numbers that are almost equal.**

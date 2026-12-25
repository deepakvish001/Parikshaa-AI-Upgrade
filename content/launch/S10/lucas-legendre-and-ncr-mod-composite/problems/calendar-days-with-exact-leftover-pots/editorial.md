## Problem

**Count the days from A to B whose row has exactly X entries not divisible by p.**

```text
Input     Output
2         2
0 8 3 2   2
0 8 3 3
```

With p = 3, day 3 is written 10 in base 3, so its count is 2 · 1 = 2. Day 1 also gives 2. No other day up to 8 does.

## Understand The Problem

- Each question has its own range and prime.
- `X` counts pots of one day, not days.
- The answer can be far above 32 bits.

> **Note:** By the digit rule, C(n, k) is not a multiple of p exactly when every base-p digit of k is at most that of n.

## Coming Up With The Solution

### Example 1: a small calendar in base 2

Take p = 2, days 0 to 6 and X = 4. The untidy pots are 1, 2, 2, 4, 2, 4, 4. Days 3, 5 and 6 have two 1-bits, so the answer is 3.

**Why this example?** The count depends on the digits of n, not on how large n is.

### Brute force

Build each row modulo p and count the non-zero entries. Up to 10^18 days this is impossible.

### Optimal

For each digit d of n there are d + 1 choices for the digit of k, so day n has the product of (d + 1) untidy pots. Count numbers below a limit with product X. The product still needed is always a divisor of X. Let free[L][v] be the number of L-digit strings with product v. Walk the digits of the limit from the top: try every smaller digit c − 1 where c divides what is needed, add free of the rest, then fix the real digit. Stop if it does not divide. The answer is below(B + 1) − below(A).

## Writing The Solution

Read the input, call `countDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:calendar-days-with-exact-lefto-run]]

The time complexity is O(t · L · D · d), L is the number of base-p digits of B, D the divisors of X and the extra space is O(L · D).

Common mistake: going on after the real digit fails to divide the needed product, which counts strings with a prefix that can never reach X.

**A product condition on digits needs only the divisors of X as states.**

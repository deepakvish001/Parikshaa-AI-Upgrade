## Problem

**Add, over all team sizes t up to n, the smallest s whose cube is divisible by t.**

```text
Input   Output
10      41
```

The teams 1, 2, 3, 5, 6, 7 and 10 need a side equal to their size. The teams 4 and 8 need 2, and 9 needs 3. The sum is 34 + 4 + 3 = 41.

## Understand The Problem

- The cube of s must be divisible by t, not s itself.
- Take the remainder only at the end: the sides are true numbers.
- `n` goes up to 10^11, so even one step a team is too many.

> **Note:** If p divides t exactly e times, then s needs p exactly `⌈e / 3⌉` times. So the side f(t) is multiplicative.

## Coming Up With The Solution

### Example 1: a team of 48

48 is 2⁴ · 3. The prime 2 is needed twice, because 2³ has only three of them. The prime 3 is needed once. So the side is 4 · 3 = 12, and 12³ = 1728 = 48 · 36.

**Why this example?** Exponent 4 is where the side stops being the product of the different primes.

### Brute force

Finding each side by its factors is 10^11 teams, far too many.

### Optimal

Write `f(t) = Σ h(k) · (t / k)` over the divisors k of t. For prime powers `h(p^e) = f(p^e) - p · f(p^(e-1))`. It is 0 for e = 1, 4, 7, … and `p^⌈e/3⌉ · (1 - p)` for the others. So h is not 0 only when all primes of k appear at least twice. Go through these k prime by prime, stop when `p²` is too large, and add `h(k) · (1 + 2 + … + ⌊n / k⌋)`.

## Writing The Solution

Read the input, call `sumOfSides`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:smallest-cube-tray-sums-run]]

The time complexity is O(√n) and the extra space is O(√n).

Common mistake: treating exponent 5 or 6 like exponent 2. The side already has p² there.

**Compare a hard function with an easy one that agrees at primes; the difference is rare.**

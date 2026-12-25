## Problem

**Find the k-th solution of x² - D·y² = s, where s is 1 or -1, modulo a prime.**

```text
Input     Output
1         18 5
13 -1 1
```

For D = 13 the smallest pair with the value -1 is x = 18 and y = 5.

## Understand The Problem

- `s = 1` and `s = -1` ask for different powers of the same smallest solution.
- A perfect square `D` has no solution with positive numbers.
- Only the remainders are printed, so no big numbers are needed.

> **Note:** For s = -1 many values of D have no solution at all.

## Coming Up With The Solution

### Example 1: an odd period of length one

Take D = 10, so a0 = 3. The next term is 6, which ends a period of length 1, and the unit is (3, 1) with 9 - 10 = -1. For s = 1 take its square: (19, 6), and 361 - 360 = 1. For s = -1 and k = 2 take its cube: (117, 37).

**Why this example?** The odd period shows that the two signs alternate between the powers.

### Brute force

Try y one by one. The smallest y can have hundreds of digits, and k can be 10^18, so neither step can be done.

### Optimal

The continued fraction of the square root of D is periodic and ends each period with the term 2·a0. The convergent just before it is the smallest unit u = x1 + y1√D, with norm (-1)^r for period r. Every positive solution of norm 1 or -1 is a power of u, and the norm of u^e is (-1)^(re). So if r is even all powers have norm 1 and -1 never happens. If r is odd, the odd powers give -1 and the even powers give 1. The period is about the square root of D long, small numbers are enough for its terms, and the convergents and the power are kept modulo the prime.

## Writing The Solution

Read the input, call `farmPlots`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-farm-square-plot-leftove-run]]

The time complexity is O(period + log k) a case and the extra space is O(1).

Common mistake: using the k-th power for s = 1 even when the period is odd.

**One unit, its powers and the parity of the period settle both equations.**

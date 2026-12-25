## Problem

**For each order, find the smallest K such that plots 1..K hold at least s pots.**

```text
Input   Output
6 2     3
5 16    7
```

A plot of length x holds gcd(6, x) pots: 1, 2, 3, 2, 1, 6, 1. The totals are 1, 3, 6, 8, 9, 15, 16. The first total at least 5 is at K = 3, and the first at least 16 is at K = 7.

## Understand The Problem

- The string passes through `gcd(n, x)` grid points after its start.
- Every order starts again from length 1.
- `K` can be as large as `10^15`.

> **Note:** The total only grows when K grows, so we may search for K.

## Coming Up With The Solution

### Example 1: width 4

For width 4 the plots hold 1, 2, 1, 4, 1, 2, 1, 4. The divisors are 1, 2, 4 with phi 1, 1, 2. For K = 8 the formula gives 1·8 + 1·4 + 2·2 = 16, the same as the sum of the list.

**Why this example?** Small enough to add by hand, and it has a repeated prime.

### Brute force

Add gcd(n, x) one plot at a time. An order of 10^15 pots may need about 10^15 plots.

### Optimal

A number g equals the sum of phi(d) over its divisors d. A divisor of gcd(n, x) divides both n and x. So the total is the sum over divisors d of n of phi(d) times the number of multiples of d up to K, which is floor(K / d). Build the divisors with their phi values from the factorization of n. Then binary search K between 1 and s, since each plot has at least one pot.

## Writing The Solution

Read the input, call `plotsNeeded`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:garden-strips-until-enough-pot-run]]

The time complexity is O(sqrt(n) + q · D · log s), D is the number of divisors of n and the extra space is O(D).

Common mistake: using `d · floor(K / d)` instead of `phi(d) · floor(K / d)`, or losing the large prime left after trial division.

**A sum of gcd values turns into a short sum over divisors, weighted by phi.**

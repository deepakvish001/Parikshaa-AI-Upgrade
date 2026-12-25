## Problem

**For every divisor g of a_1, find the largest gcd the second caravan can have, and add these up.**

```text
Input         Output
4             240
12 63 28 72
```

The divisors of 12 are 1, 2, 3, 4, 6 and 12. Jar 63 is odd and jar 28 has no factor 3. So F is 72 for g = 1, 63 for 2 and 4, 28 for 3, and gcd(63, 28) = 7 for 6 and 12. The sum is 240.

## Understand The Problem

- The best ladle of a caravan is the gcd of its jars.
- The jars that g does not divide are forced to the second caravan. Any other jar there can only lower the gcd.
- a_1 can have 103680 divisors, and the sum can pass 64 bits.

> **Note:** If g divides all jars, nothing is forced, but the second caravan still needs one jar.

## Coming Up With The Solution

### Example 1: part of a power

Jars 9, 3, 6, 54, 10. For g = 3 only jar 10 is forced, so F = 10. For g = 9 jars 3 and 6 are forced too, so F = 1. For g = 1 the fullest jar goes alone, F = 54. The sum is 65.

**Why this example?** Jars 3 and 6 have the prime 3, but not often enough for g = 9.

### Brute force

There are 2^(n-1) splits. Reading the jars for each g is still 103680 · 40000 steps. Grouping them by their gcd with a_1 does not help: there can be 40000 groups.

### Optimal

A jar is forced by g = p^t · q^u · ... if it has fewer than t factors p, or fewer than u factors q, and so on. The gcd of a union is the gcd of the gcds. So for each prime p of a_1 put the jars into boxes by their number of factors p and take running gcds. Then build the divisors prime by prime, with one gcd for each.

## Writing The Solution

Read the input, call `bestLadles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-ladles-for-the-oil-jars-run]]

The time complexity is O(n · w · log a + D · log a), w primes and D divisors of a_1 and the extra space is O(n + D).

Common mistake: counting jar 1 as well when g divides everything. The right value is the maximum of a_2 to a_n.

**When one choice forces the rest, describe the forced set by a few ready pieces.**

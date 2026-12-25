## Problem

**For each N, count the pairs a ≤ b with a × b = N, and those among them with no common divisor.**

```text
Input   Output
4       3 2
12      4 4
30      1 1
7       3 2
18
```

12 has the divisors 1, 2, 3, 4, 6, 12, so three shapes. The pair 2 and 6 shares 2, so only two are unbroken. 30 has three different primes and all four pairs are unbroken. 7 has one shape, and 18 has three, of which 3 by 6 is broken.

## Understand The Problem

- A shape is a divisor pair of N.
- In an unbroken pair every prime power of N goes wholly to one side.
- So the counts need the exponents of N only.

> **Note:** With d divisors there are (d + 1) / 2 shapes, rounded down; a perfect square has an odd d.

## Coming Up With The Solution

### Example 1: a square times a prime

Take N = 50. The cube root is below 4. Dividing by 2 gives 25 and records exponent 1. 25 is left: not a prime, but a square, so one more prime with exponent 2. That is 6 divisors and 2 primes: 3 shapes, 2 unbroken.

**Why this example?** The large prime is never found by name, only the fact that it appears twice.

### Brute force

Try every side up to the square root of N. For N near 10^18 that is 10^9 steps for one order.

### Optimal

Divide by all primes up to 10^6 while the prime is at most the cube root of what remains. The rest then has at most two prime factors. It is 1, a prime (2 divisors, 1 prime), a square of a prime (3 divisors, 1 prime), or a product of two primes (4 divisors, 2 primes). Miller-Rabin and an exact integer square root separate these. With k different primes, the unbroken shapes are 2^(k-1), since each prime power picks a side and the sides can be swapped. N = 1 has one.

## Writing The Solution

Read the input, call `floorShapes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rectangle-floors-from-one-tile-run]]

The time complexity is O(t · N^(1/3) / log N) and the extra space is O(N^(1/3)).

Common mistake: assuming the rest is a prime. It can be two primes near 10^9.

**Below the cube root you divide; above it you only need to classify.**

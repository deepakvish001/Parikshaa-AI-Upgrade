## Problem

**For each N, find a prime p and k ≥ 1 with p^k = N, or say that there is none.**

```text
Input   Output
5       2 3
8       7 2
49      -1 -1
36      13 1
13      -1 -1
1
```

8 is the third power of 2 and 49 is the square of 7. 36 is the square of 6, and 6 is not prime. 13 is itself a prime. 1 is no power with k at least 1.

## Understand The Problem

- `N` is the number of tiles, `p` the factor per level and `k` the number of levels.
- A prime number of tiles is a mosaic with exactly one level.
- A number with two different prime factors never has an answer.

> **Note:** N can be a prime close to 10^18, so anything that walks up to the square root of N is too slow for 1000 numbers.

## Coming Up With The Solution

### Example 1: a sixth power

Take N = 729. No exact root exists for k from 59 down to 7. For k = 6 the root is 3 and 3^6 = 729. 3 is prime, so the answer is 3 and 6. Trying k = 2 first would give 27, which is not prime, and a wrong "no".

**Why this example?** 729 is at once 27^2, 9^3 and 3^6. Only the largest exponent leads to the prime.

### Brute force

Find the smallest divisor by trying 2, 3, 4 and so on, then divide it out and see if 1 is left. For a large prime this is about 10^9 steps per number.

### Optimal

Since 2^60 is above 10^18, k is at most 59. If N = p^m, the largest k with an exact root is m, and that root is p. So go from k = 59 down to 1. Take a floating point root as a first guess and repair it with integer steps. At the first exact power, run Miller-Rabin with the first twelve primes as bases, which is always right for 64-bit numbers.

## Writing The Solution

Read the input, call `mosaicLevel`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mosaic-growth-level-and-factor-run]]

The time complexity is O(t · log^3 N) and the extra space is O(1).

Common mistake: trusting the floating point root, or trusting a Fermat test that a composite number can pass.

**There are few exponents, and each exponent has only one candidate base.**

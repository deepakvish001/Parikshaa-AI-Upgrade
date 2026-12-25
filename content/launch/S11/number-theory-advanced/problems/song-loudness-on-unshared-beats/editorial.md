## Problem

**Add the k-th powers of all numbers up to n that share no divisor with m.**

```text
Input    Output
10 6 2   75
```

With `m = 6` we drop the multiples of 2 and of 3. Only 1, 5 and 7 stay, and their squares add up to 75.

## Understand The Problem

- A beat is silent when some prime of `m` divides its number.
- Repeating a prime in `m` changes nothing, so only the different primes matter.
- `n` is far too large to visit the beats one by one.

> **Note:** A number up to 10^9 has at most 9 different primes, so there are at most 512 products of them.

## Coming Up With The Solution

### Example 1: two primes and a short song

Take `n = 12`, `m = 10`, `k = 1`. All beats give 78. Multiples of 2 give 2 times 21, which is 42. Multiples of 5 give 5 times 3, which is 15. Multiples of 10 give 10. The answer is 78 - 42 - 15 + 10 = 31.

**Why this example?** Beat 10 is removed twice, once for 2 and once for 5, so it has to be added back.

### Brute force

Test every beat and add its power. With `n` near 10^18 this never ends.

### Optimal

Multiples of `d` are `d, 2d, ...`, so their total is `d^k` times the power sum up to `n / d`. Inclusion-exclusion over the primes of `m` combines these. The power sum `S(x)` is a polynomial of degree `k + 1`. Compute `S(0)` to `S(k + 1)` once. Then each `S(n / d)` needs one Lagrange evaluation in `O(k)`, using prefix and suffix products. Divide first and reduce modulo the prime afterwards.

## Writing The Solution

Read the input, call `totalLoudness`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:song-loudness-on-unshared-beat-run]]

The time complexity is O(√m + k log k + 2^w · k), w ≤ 9 is the number of different primes of m and the extra space is O(k + 2^w).

Common mistake: writing `(n % p) / d`. Division does not survive the modulus, so always compute `n / d` from the real `n`.

**A power sum is just a polynomial, and a few values of it give all of them.**

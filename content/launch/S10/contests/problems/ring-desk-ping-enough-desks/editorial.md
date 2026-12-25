## Problem

**Count the steps up to K whose walk around the ring touches at least m desks.**

```text
Input     Output
1         30
32 32 3
```

For `n = 32` a step pings `32 / gcd(32, k)` desks. That is at least 3 when the gcd is 1, 2, 4 or 8. Only steps 16 and 32 have a larger gcd, so the count is 30.

## Understand The Problem

- The bot returns to desk 0 after `n / gcd(n, k)` moves.
- A step larger than `n` behaves like `k mod n`, but `K` can be far larger than `n`.
- A step equal to a multiple of `n` pings only desk 0.

> **Note:** You cannot loop over steps, because K reaches 10^18. You also cannot loop up to n.

## Coming Up With The Solution

### Example 1: a ring of 12 desks

Take `n = 12`, `K = 12`, `m = 6`. Wide means gcd at most 2. Gcd 1: steps 1, 5, 7, 11. Gcd 2: steps 2, 10. The answer is 6.

**Why this example?** The group of gcd 2 is the same as the numbers up to 6 that are coprime with 6.

### Brute force

Check all K steps with a gcd each. At K = 10^18 this is hopeless.

### Optimal

A step is wide when `gcd(n, k) ≤ n / m` (integer division). This gcd is a divisor `g` of `n`. Those `k` are `g·x` with `x ≤ K / g` and `x` coprime with `n / g`. Find the primes of `n` by trial division up to √n, build all divisors, and for each allowed `g` count `x` with inclusion and exclusion over the primes of `n / g`. A number up to 10^12 has at most 6720 divisors and 11 distinct primes, and the total work stays small.

## Writing The Solution

Read the input, call `countSteps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ring-desk-ping-enough-desks-run]]

The time complexity is O(t · (√n + D · 2^w)), D divisors and w distinct primes of n and the extra space is O(D).

Common mistake: scaling Euler's phi by `K / n`, which ignores the unfinished last block.

**Group by gcd, then divide the gcd out and count coprimes.**

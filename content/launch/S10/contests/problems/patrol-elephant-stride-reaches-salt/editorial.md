## Problem

**Count the strides up to `L` that make the elephant stop at post `x`.**

```text
Input   Output
12 3    8
4 12    24
0 24    4
5 12
```

With `n = 12` and `x = 4` only the strides divisible by 3 miss the post, because their stops are multiples of 3.

## Understand The Problem

- The stops with stride `s` are `0, s, 2s, ...` taken modulo `n`.
- `x = 0` is always reached.
- Strides larger than `n` count as well.

> **Note:** The answer depends on `s` only through `gcd(s, n)`.

## Coming Up With The Solution

### Example 1: a ring of 18 posts

Take `n = 18 = 2 · 9` and `x = 6`. The power of 2 in `x` is the same as in `n`, so 2 is free. The power of 3 in `x` is 1 but in `n` it is 2, so `s` must not be divisible by 9. Up to `L = 20` the strides 9 and 18 fail, so the answer is 18.

**Why this example?** It shows that the banned number can be a power of a prime.

### Brute force

Walk the ring for every stride up to `L`. With `L` up to `10^18` it never ends.

### Optimal

The elephant stops exactly at the multiples of `g = gcd(s, n)`, so `s` works when `g` divides `x`. Factorise `n` once by trial division. For a prime `p`, if `x` and `n` share only `p^e`, lower than the power in `n`, then `s` must not be divisible by `p^(e+1)`. Count numbers up to `L` with none of these divisors by inclusion and exclusion. The products all divide `n`, so nothing overflows.

## Writing The Solution

Read the input, call `countStrides`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:patrol-elephant-stride-reaches-run]]

The time complexity is O(√n + q · 2^k), k is the number of distinct primes of n, at most 11 and the extra space is O(2^k).

Common mistake: banning every multiple of `p`, or counting only strides coprime to `n`.

**On a ring, a step of `s` is really a step of `gcd(s, n)`.**

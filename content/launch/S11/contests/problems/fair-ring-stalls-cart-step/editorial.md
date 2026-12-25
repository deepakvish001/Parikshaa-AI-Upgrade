## Problem

**Count the steps from 1 to L that visit at least m different stalls of a ring of n.**

```text
Input    Output
12 8 4   5
```

With 12 stalls a step k visits 12 / gcd(12, k) stalls. Up to 8, the steps with at least 4 stalls are 1, 2, 3, 5 and 7.

## Understand The Problem

- A step `k` visits the multiples of `gcd(n, k)`, so `n / gcd(n, k)` stalls.
- Only steps up to `L` may be used, so the steps do not cover a full round.
- `n` is up to a million million, but it has at most 6720 divisors.

> **Note:** All steps with the same gcd are alike. So the question is the size of each gcd group.

## Coming Up With The Solution

### Example 1: eighteen stalls

Take 18 stalls and steps up to 10. Multiples of each divisor up to 10 are: 10 for 1, 5 for 2, 3 for 3, 1 for 6, 1 for 9, 0 for 18. Removing prime 2 and then prime 3 gives exact groups 3, 4, 1, 1, 1 for gcd 1, 2, 3, 6, 9. These groups add up to 10, one for every step.

**Why this example?** The limit 10 is less than 18, so the totient of a full round cannot be used.

### Brute force

Try each step and compute a gcd. L can be a million million, which is far too many.

### Optimal

Factorise `n` by trial division and list its divisors. For divisor `g`, `L // g` steps have a gcd that is a multiple of `g`. Go prime by prime: for every `g` in increasing order with `g·p` dividing `n`, subtract the value of `g·p`. What remains is the number of steps with gcd exactly `g`. Add the groups with `n / g ≥ m`.

## Writing The Solution

Read the input, call `goodSteps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fair-ring-stalls-cart-step-run]]

The time complexity is O(√n + d · w), d is the number of divisors of n, w the number of its primes and the extra space is O(d).

Common mistake: taking the answer of a full round and cutting it at L. The good steps are spread over the round.

**Count multiples first, then subtract to get exact values.**

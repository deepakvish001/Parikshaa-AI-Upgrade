## Problem

**Count the hooks of a wheel of size `m` that at least one dyer reaches.**

```text
Input   Output
12 2    4
8 6
```

With `m = 12`, step 8 reaches the multiples of `gcd(8, 12) = 4`, and step 6 reaches the multiples of 6. The union is 0, 4, 6, 8.

## Understand The Problem

- A dyer keeps moving, so she visits `0, s, 2s, ...` modulo `m`.
- These are exactly the multiples of `gcd(s, m)`.
- The sets of different dyers overlap, and each hook counts once.

> **Note:** `m` is as large as `10^12`, so nothing may walk over the hooks.

## Coming Up With The Solution

### Example 1: a wheel of 18 hooks

Take `m = 18` with steps 4 and 9. The gcd values are 2 and 9. The divisors of 18 that 2 or 9 divides are 2, 6, 9 and 18. Their groups have phi(9)=6, phi(3)=2, phi(2)=1 and phi(1)=1 hooks, so 10 hooks are used.

**Why this example?** It has two gcd values that meet at 18, so adding the sizes 9 and 2 would count one hook twice.

### Brute force

Walk each dyer until she is back at 0 and mark hooks. It needs up to `n * m` steps, far beyond any limit.

### Optimal

Put every hook into the group `gcd(hook, m) = g`. A dyer with gcd `d` uses hook `x` exactly when `d` divides `x`, and since `d` divides `m`, that means `d` divides `g`. So a whole group is used or unused. Its size is `phi(m/g)`. Factorise `m` by trial division, list its divisors in increasing order, mark each `gcd(s, m)`, and let a divisor be marked when it is a marked one times a prime, step by step. Add `phi(m/g)` for the marked ones.

## Writing The Solution

Read the input, call `usedHooks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:dye-wheel-hooks-that-get-cloth-run]]

The time complexity is O(sqrt(m) + n log m + D · w) and the extra space is O(D).

Common mistake: taking the gcd of all the steps. That set is what the dyers reach by combining moves, not what any one of them reaches.

**A union of multiple sets on a cycle is a sum of phi over the divisors that are covered.**

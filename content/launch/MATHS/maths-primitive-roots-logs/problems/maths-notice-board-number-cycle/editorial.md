## Problem

**Find the first day whose number returns, and the length of the cycle, for the powers of `a` modulo `m`.**

```text
Input     Output
5         0 6
2 9       2 2
2 12      3 1
10 1000   2 1
6 9       0 1
5 1
```

With `a = 2`, `m = 12` the board shows 1, 2, 4, 8, 4. The number of day 2 returns 2 days later, so the answer is `2 2`.

## Understand The Problem

- `s` is the day where the cycle begins, `p` its length.
- The order of a number `a` modulo `r`, with no common factor, is the smallest `k ≥ 1` with `a^k` leaving remainder 1.
- With `m = 1` every number is 0, so the answer is `0 1`.

> **Note:** `m` reaches 10^9, so the board can run for about 10^9 days before it repeats. Walking it is hopeless.

## Coming Up With The Solution

### Example 1: a modulus with a shared prime

Take `a = 6` and `m = 40 = 8 · 5`. The prime 2 divides 6 once and appears three times in 40, so it needs 3 days to become 0 modulo 8. The part 5 is coprime to 6, and 6 leaves remainder 1 modulo 5, so its order is 1. The answer is `3 1`.

**Why this example?** It shows both parts at once, a tail from the shared prime and a cycle from the other one.

### Brute force

Keep a table of numbers already seen and walk day by day. A period close to `m` means close to 10^9 steps in a single case.

### Optimal

The Chinese remainder theorem lets each prime power of `m` be studied alone. A prime `q` with `q^e` in `m` and `q^v` in `a` gives `a^k = 0` modulo `q^e` exactly from `k ≥ e / v`, so it needs `ceil(e / v)` days. A prime that does not divide `a` gives an invertible `a`, whose powers come back to 1 and are periodic from day 0. So `s` is the largest tail and `p` is the order of `a` modulo the product `r` of the other prime powers. By Euler, `a^phi(r)` is 1, so the order divides `phi(r)`. Start with `phi(r)` and divide by each of its primes while the power stays 1.

## Writing The Solution

Read the input, call `noticeCycle`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-notice-board-number-cycl-run]]

The time complexity is O(t · √m) and the extra space is O(1).

Common mistake: taking the order modulo all of `m`, which has no meaning when `a` and `m` share a factor.

**Split the modulus into the shared part, which dies, and the coprime part, which cycles.**

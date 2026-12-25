## Problem

**Add up, over `D` evenings, how many boats are back in their first berth.**

```text
Input    Output
12 5 3   20
```

With `n = 12` and `a = 5`, evening 1 has 4 boats home, evening 2 has all 12, and evening 3 has 4 again. The sum is 20.

## Understand The Problem

- Every evening is counted from the first day, not from the previous evening.
- Berth 0 never moves.
- `D` is far too large to walk through.

> **Note:** The same boat may get many lamps, one for each evening it is home.

## Coming Up With The Solution

### Example 1: a prime number of berths

Take `n = 7` and `a = 2`, with `D = 6`. The powers 2, 4, 1 repeat. On evenings 3 and 6 all 7 boats are home. On the other 4 evenings only berth 0 is. The sum is `14 + 4 = 18`.

**Why this example?** It shows that the answer depends on when `a^d` becomes 1 for a part of `n`.

### Brute force

Move all the boats evening by evening. That is `D · n` work, impossible at these limits.

### Optimal

After `d` evenings boat `i` is home when `(a^d − 1) · i` is a multiple of `n`. There are `g = gcd(a^d − 1, n)` such berths. Now `g` equals the sum of `φ(e)` over all divisors `e` of `g`. A divisor `e` of `n` divides `a^d − 1` exactly when `d` is a multiple of the order of `a` modulo `e`. So swap the two sums: the answer is `φ(e) · floor(D / ord_e)` summed over divisors of `n`. There are at most 6720 of them. Find orders for prime powers, then join them with lcm.

## Writing The Solution

Read the input, call `luckyTotal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:round-harbour-boats-back-home-run]]

The time complexity is O(√n + τ(n) · log n), τ(n) is the number of divisors and the extra space is O(τ(n)).

Common mistake: using the order modulo `p` for `p²` as well. It can be `p` times larger.

**Swap the sum over days with a sum over divisors.**

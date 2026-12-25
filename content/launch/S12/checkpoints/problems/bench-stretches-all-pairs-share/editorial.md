## Problem

**Count the blocks in which every two codes share a divisor greater than 1.**

```text
Input          Output
5              9
6 10 15 7 14
```

In 6 10 15 7 14 the longest friendly blocks ending at the five seats have lengths 1, 2, 3, 1 and 2, which add up to 9.

## Understand The Problem

- The condition is about every pair, not about one divisor of the whole block.
- Code 1 can talk to nobody.
- Single seats count.

> **Note:** The answer can pass 2^31, so keep it in 64 bits.

## Coming Up With The Solution

### Example 1: a late stranger

Take 4 6 9. The window holds 4, then 4 and 6. Code 9 is coprime to 4, so seat 1 leaves. Now 6 and 9 share 3. The lengths are 1, 2 and 2, so the answer is 5.

**Why this example?** It shows that only the new member can break a friendly window.

### Brute force

Test every pair of every block with gcd. That is cubic.

### Optimal

A block inside a friendly block is friendly, so the left end never moves back. When c_r arrives, shrink from the left while the window holds a code coprime to it. To count such codes, use cnt[d] for square-free d: the sum of mu(d)·cnt[d] over the divisors d of c_r is exactly the number of coprime codes. A code has at most 64 square-free divisors.

## Writing The Solution

Read the input, call `friendlyStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bench-stretches-all-pairs-shar-run]]

The time complexity is O(n · 64 + C log C) and the extra space is O(C).

Common mistake: Keeping only the gcd of the window, which rejects 6, 10, 15.

**For "is something in the set coprime to x", count with the Mobius function.**

## Problem

**Count the messages of duration exactly T that are not a shorter message repeated.**

```text
Input   Output
2 5     7
1 2
```

The 8 messages of 5 seconds use keys of 1 and 2 seconds. Only `11111` is a repeated block, so 7 remain.

## Understand The Problem

- Keys are different signals even with equal length.
- An echo repeated r times has duration r times the block, so r divides T.
- If nothing lasts exactly T, the answer is 0.

> **Note:** T is up to 10^12, so no table over all durations is possible.

## Coming Up With The Solution

### Example 1: a duration with two different primes

Take two keys of 1 second and T = 6. All messages are 64. Echoes of two halves are 8, echoes of three parts are 4, and the 2 messages `aaaaaa` and `bbbbbb` were removed twice. So the answer is 64 - 8 - 4 + 2 = 54.

**Why this example?** 6 has two primes, so the adding back step is visible.

### Brute force

Build every message of duration T and check each block length. The number of messages grows exponentially, so this dies near T = 30.

### Optimal

Let F(t) count all messages of duration t; it obeys F(t) = sum of F(t - len_i), so a power of a 10 by 10 matrix gives it. Every message is a unique shortest block repeated r times, so F(T) is the sum of P(T/r). Möbius inversion gives P(T) as the sum of mu(d) F(T/d). Only divisors made of distinct primes matter, at most 2048 of them.

## Writing The Solution

Read the input, call `freshMessages`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:telegraph-messages-with-no-rep-run]]

The time complexity is O(√T + 40 · 10^3 + D · 40 · 10^2), D ≤ 2048 and the extra space is O(40 · 10^2).

Common mistake: Subtracting only the prime repeat counts, or giving a sign to divisors that hold a squared prime.

**Repetition of a block turns into divisors of the length, and Möbius undoes it.**

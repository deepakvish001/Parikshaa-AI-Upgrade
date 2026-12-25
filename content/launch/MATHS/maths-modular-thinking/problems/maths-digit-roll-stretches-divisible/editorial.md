## Problem

**Count the stretches of the digit string that form a number divisible by k.**

```text
Input   Output
2512    3
4
```

In 2512 the stretches 12, 512 and 2512 are divisible by 4, so the answer is 3.

## Understand The Problem

- A stretch is a run of digits, read as a number.
- Leading zeros are allowed.
- The count can be about 5 billion, so use 64 bits.

> **Note:** Divisibility by 2^a · 5^b depends only on the last max(a, b) digits.

## Coming Up With The Solution

### Example 1: stretches divisible by 2

In 34 with k = 2 the stretches are 3, 4 and 34. Only 4 and 34 are even, so the answer is 2.

**Why this example?** With k = 2 only the last digit matters, which shows the idea of a short tail.

### Brute force

Extend from every start and keep the remainder. For 100000 digits this is 5 billion steps.

### Optimal

Split `k = t · m`, where `t` holds the factors 2 and 5. Let `c` be the larger exponent; `t` divides `10^c`. A stretch of at least `c` digits is divisible by `t` when its last `c` digits are. It is divisible by `m` when the remainders of the two endings, before and after the stretch, are equal, because 10 can be cancelled modulo `m`. Move the right end, add each allowed left end into a map, and add its count when the tail test passes. Check the fewer than 30 short lengths directly.

## Writing The Solution

Read the input, call `countStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-digit-roll-stretches-div-run]]

The time complexity is O(n · c), c ≤ 29 and the extra space is O(n).

Common mistake: comparing ending remainders modulo `k` itself; 10 cannot be cancelled when `k` shares a factor with it.

**Split the divisor: one part is a tail test, the other part is a remainder count.**

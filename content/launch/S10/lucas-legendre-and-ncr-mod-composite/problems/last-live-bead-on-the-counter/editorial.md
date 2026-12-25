## Problem

**Count the zeros at the end of C(n, k) in base b and find the digit before them.**

```text
Input   Output
12 3    0 10
5 2     1 4
48 1    0 7
7 1
```

48 is 4 times 12, so in base 12 it is written as the digits 4 and 0. That gives one zero and the digit 4.

## Understand The Problem

- `b` is one base for all questions and may hold a prime several times.
- `z` counts whole factors of `b`, not factors of its primes.
- `d` is never 0, and it is printed in decimal even when it is above 9.

> **Note:** n is up to 10^18, so the number itself can never be written down.

## Coming Up With The Solution

### Example 1: a base with a repeated prime

Take base 12 and the number 72 = 8 · 9. The prime 2 appears 3 times and 12 needs two of them, so it allows 1 zero. The prime 3 appears 2 times, so it allows 2. The smaller is 1. 72 / 12 = 6, so the answer is 1 6.

**Why this example?** The two primes allow different numbers of zeros, and the leftover still holds both.

### Brute force

Build C(n, k) exactly and divide by 12 while it divides. The number has about 10^17 digits at the largest size, so this works only for tiny n.

### Optimal

Split b into prime powers q = p^a. The count v of p in C(n, k) is the count in n! minus the counts in k! and (n-k)!. The product of the other factors modulo q repeats every q numbers, so a prefix table of size q and a loop over n, n/p, n/p² give it. The zeros are the smallest v // a. Modulo q, the number divided by b^z is unit · p^(v − a·z) times the inverse of (b/q)^z. The Chinese remainder theorem joins these into d.

## Writing The Solution

Read the input, call `lastBeads`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:last-live-bead-on-the-counter-run]]

The time complexity is O(b + t · w · log n), w is the number of different primes of b and the extra space is O(b).

Common mistake: dividing only by the powers of p and forgetting that b^z also holds the other primes, which change the remainder modulo q.

**Count each prime, strip the whole base, then join the remainders.**

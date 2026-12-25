## Problem

**Find every code whose two powers modulo the prime p equal the two stamps.**

```text
Input         Output
13 4 6 3 12   2
              2 11
```

Modulo 13 the codes with fourth power 3 are 2, 3, 10 and 11, and among them 2 and 11 also have sixth power 12.

## Understand The Problem

- A code is from 0 to `p - 1`.
- Both stamps must match the same code.
- One stamp alone may allow almost `p` codes, but both together allow at most 50000.

> **Note:** Listing the roots of one stamp and filtering them by the other can be far too slow.

## Coming Up With The Solution

### Example 1: two stamps on the modulus 11

Take p = 11, k = 2, m = 5, a = 9, b = 1. With primitive root 2, log 9 is 6 and log 1 is 0. So 2y = 6 modulo 10 gives y = 3 modulo 5, and 5y = 0 gives y = 0 modulo 2. Together y = 8 modulo 10, and 2^8 is 3 modulo 11.

**Why this example?** Each stamp alone allows more than one code, and only the merge finds the one.

### Brute force

Try all p codes with two fast powers each. For p near 10^9 that is billions of operations.

### Optimal

Zero has all powers zero, so it works exactly when a = b = 0, and no other code gives a zero stamp. Every other code is g^y for a primitive root g, found by testing g^((p-1)/q) for each prime q of p - 1. Take logs of a and b with baby step giant step. Each equation c·y = u modulo n is solvable when d = gcd(c, n) divides u, giving one class modulo n/d. Merge the two classes with the Chinese remainder theorem after checking that they agree modulo the gcd of their moduli. The result has gcd(k, m, n) codes; walk them by multiplying by g^modulus and sort.

## Writing The Solution

Read the input, call `secretCodes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-post-office-two-stamp-co-run]]

The time complexity is O(sqrt(p) + d log d), d is the number of codes and the extra space is O(sqrt(p) + d).

Common mistake: merging the two classes as if their moduli were coprime.

**In the world of logarithms, roots are just linear equations.**

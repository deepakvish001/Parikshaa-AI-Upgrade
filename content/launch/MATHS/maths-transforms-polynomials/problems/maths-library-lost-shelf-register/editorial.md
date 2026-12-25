## Problem

**Recover the lexicographically smallest register whose pair counts are the list c.**

```text
Input           Output
7               0 0 2 1 0 0 0
0 0 0 0 4 4 1
```

The list starts with four zeros, so the register is empty in classes 0 and 1. Class 2 has 2 books, the smaller root of 4, and class 3 has 1, because 2·2·1 = 4.

## Understand The Problem

- `c` is the square of the register seen as a polynomial, cut after `n` terms.
- All arithmetic is modulo 998244353.
- Lexicographic order decides between the two roots and fills free classes with 0.

> **Note:** A square can start only at an even place, and only with a number that is itself a square.

## Coming Up With The Solution

### Example 1: a shelf that starts late

Take `n = 5` and `c = 0 0 1 2 3`. The first non-zero is at index 2, so the register starts at class 1 with value 1. Index 3 says 2·a[2] = 2, so a[2] = 1. Index 4 says 2·a[3] + 1 = 3, so a[3] = 1. Class 4 does not touch any of the five counts.

**Why this example?** It shows the shift, the forced values and the free class in one small list.

### Brute force

Solve for one value of the register at a time from the equation for the next count. That is about 800 million multiplications for 40000 values.

### Optimal

Find the first non-zero index `t`. It must be even and `c[t]` must have a root, found by Tonelli-Shanks. Call `b` the list from `t` on. If `r` squared equals `b` for `m` terms, then `(r + b/r)/2` squared equals `b` for `2m` terms, because the error gets squared. Each step needs one series inverse and one product with the number theoretic transform, so the total is `O(n log n)`. Put `r` at place `t/2` and leave the rest zero.

## Writing The Solution

Read the input, call `recoverShelf`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-library-lost-shelf-regis-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: assuming the first count is non-zero, or even equal to 1. That is the easy form of the problem, and it fails here.

**Strip the zeros first, then Newton can work.**

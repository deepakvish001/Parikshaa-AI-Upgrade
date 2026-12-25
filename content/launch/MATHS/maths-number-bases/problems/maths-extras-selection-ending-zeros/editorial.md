## Problem

**Find the number of zeros at the end of C(n, r) written in base b.**

```text
Input     Output
2         1
10 3 10   2
36 1 6
```

120 = 8 · 3 · 5 holds 10 once, so one zero. 36 = 6 · 6 holds 6 twice, so two zeros.

## Understand The Problem

- A zero at the end means one more factor `b`.
- `n` is up to 10^15, so `C(n, r)` itself can never be built.
- `b` is small enough to split into primes by trial division.

> **Note:** The base can be composite, and a prime can appear in it more than once.

## Coming Up With The Solution

### Example 1: a base with a square factor

Take C(8, 2) = 28 and b = 4 = 2^2. The power of 2 is L(8) - L(2) - L(6) = 7 - 1 - 4 = 2. Divide by 2: one zero. Indeed 28 is 130 in base 4.

**Why this example?** Forgetting to divide by the exponent would give two zeros here.

### Brute force

Build C(n, r) as a big number and divide by b again and again. With n near 10^15 the number has far more digits than any memory holds.

### Optimal

The number of zeros is the largest z with b^z dividing C(n, r). If b is the product of p^a, this means a·z is at most the power e of p in C(n, r), for every prime p. So z is the minimum of e/a. The power of p in x! is x/p + x/p^2 + ..., because every multiple of p gives one factor, every multiple of p^2 one more, and so on. Powers subtract on division, so e = L(n) - L(r) - L(n-r). Factor b by trial division up to its square root.

## Writing The Solution

Read the input, call `endingZeros`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-extras-selection-ending-run]]

The time complexity is O(t · (sqrt(b) + log b · log n)) and the extra space is O(1).

Common mistake: Taking only the largest prime of b. In a factorial it is often the limit, but in C(n, r) the carries can make any prime the limit.

**Trailing zeros in base b are decided prime by prime, and the scarcest prime power wins.**

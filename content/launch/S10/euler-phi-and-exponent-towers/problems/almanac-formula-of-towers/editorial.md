## Problem

**Evaluate a postfix formula with +, * and ^ modulo m.**

```text
Input           Output
1000 7          517
2 3 2 ^ ^ 5 +
```

3^2 is 9, then 2^9 is 512, then 512 + 5 is 517, and 517 modulo 1000 is 517.

## Understand The Problem

- `^` takes the value below as base and the top value as exponent.
- Values are exact and astronomically large; only the result is reduced.
- The base may share primes with `m`.

> **Note:** The chain m, phi(m), phi(phi(m)), ... reaches 1 in about 2 log m steps.

## Coming Up With The Solution

### Example 1: 2^(2^5) modulo 12

phi(12) is 4. The exponent 32 is large, so we use 32 mod 4 + 4 = 4, and 2^4 = 16 leaves 4 modulo 12.

**Why this example?** 2 and 12 share a prime, so plain reduction modulo phi would give 2^0 = 1, which is wrong.

### Brute force

Walk the powers of each base modulo the current number to find the true period. It costs up to m steps per power.

### Optimal

For an exponent x of at least log2(m), a^x ≡ a^(x mod phi(m) + phi(m)) modulo m. So a power modulo m needs its exponent modulo phi(m) only, that one needs phi(phi(m)), and so on. Compute, bottom up on the stack, every value modulo every link of the chain, plus its true size capped at 64. A small size is used as the exponent directly; a large one uses the next link's remainder plus that link.

## Writing The Solution

Read the input, call `almanacValue`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:almanac-formula-of-towers-run]]

The time complexity is O(n · L · log m), L is the length of the phi chain (about 30) and the extra space is O(n · L).

Common mistake: adding phi even for small exponents, or forgetting it for large ones.

**Carry all the remainders of the chain together, and one capped size.**

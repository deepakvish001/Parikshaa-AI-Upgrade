## Problem

**Find the lowest floor from which the dial mark stops changing, and that mark.**

```text
Input   Output
1       3 87
3 100
```

For a = 3 and m = 100 the floors point at 3, 27, 87, 87 and so on. So H is 3 and the mark is 87.

## Understand The Problem

- Floor 1 is `a`, and each floor above is `a` to the power of the one below.
- Only the remainder modulo `m` is shown.
- One equal pair of floors is not the definition: all higher floors must agree.

> **Note:** The floor numbers cannot be built. Only remainders, and whether a number is small, are needed.

## Coming Up With The Solution

### Example 1: the tower of 2 with a dial of 10 marks

The numbers are 2, 4, 16, 65536 and then huge. Modulo 10 they show 2, 4, 6, 6. Every later floor also shows 6, so H is 3 and the mark is 6.

**Why this example?** The base shares a factor with 10, so plain Euler's theorem would not be allowed here.

### Brute force

Find where the powers of `a` start to repeat for each modulus and reduce the exponent into that cycle. It costs about m steps per floor, too slow for 10^7.

### Optimal

For `b` at least as large as any prime power in `m`, `a^b ≡ a^(b mod phi(m) + phi(m))` modulo `m`. So floor `h` modulo `m` needs floor `h-1` modulo `phi(m)`. The chain `m, phi(m), ...` reaches 1 within about 25 steps. Keep one value per modulus, stored as the true value if it is below the modulus, else remainder plus modulus. Build 40 floors from the bottom. Then walk down from floor 40 while the mark stays the same.

## Writing The Solution

Read the input, call `steadyFloor`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tower-floor-where-mark-settles-run]]

The time complexity is O(q · (√m + F · C · log m)), C is the length of the phi chain, F = 40 and the extra space is O(C).

Common mistake: dropping the added `phi(m)`. It is harmless when `a` and `m` are coprime and wrong otherwise.

**A power tower modulo m only depends on the short chain of phi values.**

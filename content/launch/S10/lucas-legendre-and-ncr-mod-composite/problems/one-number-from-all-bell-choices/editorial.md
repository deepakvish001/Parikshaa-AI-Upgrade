## Problem

**Split the product of all of row n into a power of p and the rest modulo p^e.**

```text
Input   Output
2       5 3
4 2 3   2 1
5 2 2
```

96 = 32 · 3, so for p = 2 we have E = 5 and M = 3. Modulo 8 that stays 3.

## Understand The Problem

- `M` has no factor `p`, so its remainder is never 0.
- `E` is a plain number that can pass 10^15.
- Each question has its own `p` and `e`.

> **Note:** n is up to 10^14, so even a loop over the entries of the row is too slow.

## Coming Up With The Solution

### Example 1: counting how often a number appears

For n = 4 the product is 4!^5 divided by the squares of all factorials up to 4. The number 1 appears -3 times, 2 appears -1 times, 3 appears 1 time and 4 appears 3 times. So R = 3 · 64 / 2 = 96.

**Why this example?** It shows the rule j^(2j − n − 1), where small numbers cancel out.

### Brute force

Build all entries and multiply them. The product has about n² digits, so only tiny n works.

### Optimal

R is the product of j^(2j − n − 1). E is the sum over powers P of p of (n//P)·(P−1−n mod P). For M, numbers not divisible by p are grouped by residue r modulo q = p^e. The exponents in a group form an arithmetic series. It is needed only modulo φ = q − q/p, because r^φ is 1. Multiples j = p·t have the unit part of t and exponent 2p·t − n − 1, so repeat on n//p with the step multiplied by p.

## Writing The Solution

Read the input, call `productRow`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-number-from-all-bell-choic-run]]

The time complexity is O(t · q · log_p n · log q), q = p^e and the extra space is O(1).

Common mistake: reducing exponents modulo q instead of φ, or dropping the multiples of p after their factors p were counted.

**Weighted factorials split the same way as plain ones: units now, multiples one level down.**

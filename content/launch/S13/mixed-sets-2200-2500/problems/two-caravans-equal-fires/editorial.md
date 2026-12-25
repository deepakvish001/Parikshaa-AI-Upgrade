## Problem

**Count the pairs a ≤ A, b ≤ B for which g = gcd(a, b) divides the number of groups (a + b) / g.**

```text
Input   Output
6 10    45
```

Size 1 gives the 38 coprime pairs. Size 2 needs x ≤ 3, y ≤ 5, coprime, with an even sum: 5 pairs. Size 3 needs x ≤ 2, y ≤ 3 with 3 dividing the sum: 2 pairs. Size 4 gives none.

## Understand The Problem

- Each pair belongs to one g only.
- One fire is always fine, so all coprime pairs are good.
- The answer can pass 32 bits.

> **Note:** The rule needs a + b to be a multiple of g · g, and that is why large g are impossible.

## Coming Up With The Solution

### Example 1: 6 shares a factor

g = 6, d = 2: x = 2u and y = 2v. 6 divides 2(u + v) when 3 divides u + v. With u ≤ 4 and v ≤ 5 the first 3 values of u give 5 pairs, one for each v. For u = 4, v must be 2 or 5: 2 more. In all 7.

**Why this example?** The step shrinks from 6 to 3 because d shares a factor with g.

### Brute force

9 · 10^10 pairs, each with a gcd.

### Optimal

Fix g. Then g ≤ x + y ≤ (A + B)/g, so g is below 800. To keep only coprime x and y, add all pairs, subtract those with a common prime, and so on: sign mu(d) for each squarefree d. For x = du, y = dv the condition becomes step | u + v with step = g / gcd(g, d). Full rounds of u give one u for every v. In the last round, rest and over decide. The sum of M/g over all g is about M log M.

## Writing The Solution

Read the input, call `countCamps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-caravans-equal-fires-run]]

The time complexity is O(M log M · log), M = min(A, B) and the extra space is O(M).

Common mistake: keeping g as the step after d is taken out. That loses pairs whenever g and d share a factor.

**Fix the gcd first, and look how strongly the condition bounds it.**

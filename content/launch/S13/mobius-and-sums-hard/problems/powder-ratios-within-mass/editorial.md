## Problem

**Count the different ratios x : y that fit on a scale of n grams.**

```text
Input    Output
13 1 2   28
```

On 13 grams with p = 1 and q = 2 there are 36 mixes. Among them, 6 have two even numbers and 2 have two multiples of 3. The rest, 28, are the lightest mixes of their ratios.

## Understand The Problem

- Both powders must be in the mix.
- If a ratio fits at all, its smallest whole numbers fit too.
- So each ratio is one pair (x, y) with gcd 1.

> **Note:** For a shared divisor d, `p·x + q·y ≤ n / d` is the same as `≤ ⌊n / d⌋`, because the left side is a whole number.

## Coming Up With The Solution

### Example 1: a scale of 10 grams

Take p = 2 and q = 3 with n = 10. The mixes are (1,1), (2,1), (3,1), (1,2) and (2,2): 5 in all. Halving the scale to 5 grams leaves only (1,1). So the answer is 5 − 1 = 4.

**Why this example?** One mix, (2,2), repeats a ratio, and you see exactly where it is removed.

### Brute force

With p = q = 1 there are 5 · 10^17 mixes, so listing them is hopeless.

### Optimal

The answer is `Σ μ(d) · F(⌊n / d⌋)`, where F(m) counts all mixes on m grams. Group equal quotients. Each block needs the sum of μ up to `n / j`: sieve up to `n^(2/3)` and get the rest from `M(x) = 1 - Σ M(x / i)` for i ≥ 2. F(m) is a sum of `⌊(a·i + b) / c⌋`. Take out whole parts, then swap the axes, and the numbers shrink as in the Euclidean algorithm.

## Writing The Solution

Read the input, call `countRatios`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:powder-ratios-within-mass-run]]

The time complexity is O(n^(2/3) + √n · log n) and the extra space is O(n^(2/3)).

Common mistake: walking over x inside F. All blocks together then cost more than 10^10 steps.

**Möbius removes the gcd, and Euclid counts the triangle.**

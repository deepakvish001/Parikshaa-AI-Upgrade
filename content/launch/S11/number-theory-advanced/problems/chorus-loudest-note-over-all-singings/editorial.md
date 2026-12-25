## Problem

**Add up the highest note over every possible choice of notes, modulo 1000000007.**

```text
Input   Output
2       13
2 3
```

With limits 2 and 3 there are 6 choices and the highest note is at most 3. The products of `min(y, c)` for y = 0, 1, 2 are 0, 1, 4. So the answer is `3·6 - 5 = 13`.

## Understand The Problem

- Every singer chooses alone, so the number of singings is the product of the limits.
- A singing counts once with its own highest note.
- The limits are far too big to walk through height by height.

> **Note:** The number of singings with everyone at most `y` is the product of `min(y, c[i])`.

## Coming Up With The Solution

### Example 1: two singers with a wide gap

Take limits 1 and 4. There are 4 singings and the top note is 4. For y = 0, 1, 2, 3 the products are 0, 1, 2, 3, which add to 6. The answer is `4·4 - 6 = 10`, the same as 1 + 2 + 3 + 4.

**Why this example?** One singer is already full while the other still grows, so the power of y drops from 2 to 1.

### Brute force

Try every singing. With limits near 10^9 this is impossible. Even a loop over all heights takes 10^9 rounds of k multiplications.

### Optimal

The highest note `m` equals the number of heights `x ≤ m`. So the answer is `M · all - Σ (product for y)` over `y` from 0 to `M - 1`, where `M` is the largest limit. Sort the limits. When `y` lies between the `j`-th and the next limit, the product is `(c1 · ... · cj) · y^(k - j)`. So we need `F(n) = 1^e + ... + n^e`, a polynomial of degree `e + 1`. Its values at `0..e + 1` fix it, and Lagrange interpolation gives `F(n)` in O(e) with prefix and suffix products. Keep the powers `i^e` and multiply them once more for the next `e`. The total is O(k²).

## Writing The Solution

Read the input, call `loudestTotal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:chorus-loudest-note-over-all-s-run]]

The time complexity is O(k²) and the extra space is O(k).

Common mistake: using `e + 1` points. A sum of e-th powers has degree `e + 1`, so it needs `e + 2`.

**A huge range that splits into a few polynomial pieces needs only a few values from each piece.**

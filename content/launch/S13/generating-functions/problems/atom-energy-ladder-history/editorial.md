## Problem

**Count the n-second walks from level s to level e when stays, ups and downs have several ways.**

```text
Input     Output
3 3 1 2   8
1 0 0
2 1
1 1
```

Two stays and an up give 2, up-down-up gives 4, and up-up-down gives 2, in total 8.

## Understand The Problem

- Up and down numbers of the same pair of levels can differ.
- `n` can be a billion and `m` 12000, so n · m steps are impossible.
- `s` can be above, below or equal to `e`.

> **Note:** A zero may cut the ladder.

## Coming Up With The Solution

### Example 1: two levels, all numbers 1, from level 1 to level 1

Q = (1 - x)(1 - x) - x² = 1 - 2x. The level above gives P = 1 - x. P/Q = 1 + x + 2x² + 4x³ + ... For n = 2 the two walks are stay-stay and up-down.

**Why this example?** Both the determinant and the smaller one can be checked by hand.

### Brute force

Push the counts of all levels one second forward, n times. That is 12 trillion steps.

### Optimal

The series over n is the entry (s, e) of 1/(I - xT). By Cramer's rule it is a smaller determinant over the full one. T has only three diagonals, so the smaller one splits into the levels below, the levels above, and the direct steps between. Each determinant obeys a rule with two earlier terms, which is a product of 2 × 2 matrices of polynomials. Multiply them in halves. For coefficient n of P/Q, multiply both by Q(-x). Q becomes even, so keep the terms of P with the parity of n and halve n.

## Writing The Solution

Read the input, call `countHistories`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:atom-energy-ladder-history-run]]

The time complexity is O(m log² m + m log m log n) and the extra space is O(m log m).

Common mistake: dropping the levels below the start. A walk may go down first and come back.

**Walks on a path are a quotient of determinants, and a huge n costs only about 30 halvings.**

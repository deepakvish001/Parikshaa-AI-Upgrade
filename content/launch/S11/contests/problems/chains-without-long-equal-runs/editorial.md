## Problem

**Count sequences of link lengths with sum `L` in which no length repeats more than `c` times in a row.**

```text
Input   Output
3 2 2   2
1 2
```

Three sequences add up to 3. Only 1+1+1 has a run longer than 2, so the count is 2.

## Understand The Problem

- Order matters, so 1+2 and 2+1 are two chains.
- The rule is only about links next to each other.
- The count is taken modulo `998244353`.

> **Note:** Cut every chain into maximal runs; neighbouring runs have different lengths.

## Coming Up With The Solution

### Example 1: one kind, c equal to 2

With link 1 alone and c = 2, only the chains of length 1 and 2 are good. Its term is (x − x^3)/(1 − x^3), and 1/(1 − term) is 1 + x + x^2.

**Why this example?** It shows that the fraction really cuts off long runs, including all the terms that are added back.

### Brute force

Count by length, last link and run length. That is about L times d times c states.

### Optimal

Let `r` be the allowed runs of one kind, `y + ... + y^c`. If every run of that kind gets weight `r / (1 + r)`, then free joining of these weights counts exactly the chains whose neighbouring runs differ. That weight is `(y − y^(c+1)) / (1 − y^(c+1))`. Its powers are spaced `a · (c+1)` apart, so all kinds together need about L log L additions into `g`. The answer is the `x^L` coefficient of `1 / (1 − g)`. Newton doubling computes it: new = old · (2 − f · old), with NTT for the products.

## Writing The Solution

Read the input, call `countChains`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:chains-without-long-equal-runs-run]]

The time complexity is O(L log L) and the extra space is O(L).

Common mistake: subtracting the long run only once, or using a quadratic recurrence.

**Rules about neighbouring runs become free terms after one substitution.**

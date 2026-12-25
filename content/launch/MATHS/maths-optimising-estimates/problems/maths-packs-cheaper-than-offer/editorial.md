## Problem

**For each offer, count the packs with a lower rate and with exactly the same rate.**

```text
Input    Output
4 4      1 2
30 100   4 0
45 150   0 1
20 50    3 0
50 200
3 10
1 1
1 4
7 20
```

For 3 rupees per 10 grams, the pack with 50 for 200 is cheaper, and the packs 30 for 100 and 45 for 150 match.

## Understand The Problem

- A rate is price divided by grams, kept exact.
- 30 for 100 and 45 for 150 are the same rate.
- Each offer is answered on its own.

> **Note:** Both `n` and `q` are 18000, so looking at all packs for all offers is too slow in a slow language.

## Coming Up With The Solution

### Example 1: two close rates

Compare 5 / 7 with 7 / 10. Multiply across: 5 · 10 = 50 and 7 · 7 = 49. Since 50 is larger, 5 / 7 is the dearer rate. No division is needed.

**Why this example?** The two rates are 0.714 and 0.700, close enough to show that the whole-number test decides without rounding.

### Brute force

For every offer, test every pack. That is more than 300 million tests.

### Optimal

For positive numbers, `a/b < c/d` is the same as `a·d < c·b`, because multiplying both sides by `b·d` keeps the order. Each product is at most `10^18`, so it fits in 64 bits. Sort the packs once with this test. Then for one offer, the cheaper packs come first, the equal ones form one block, and the dearer ones follow. Two binary searches find where the block starts and where it ends. The start is the first answer, and the length of the block is the second.

## Writing The Solution

Read the input, call `countCheaper`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-packs-cheaper-than-offer-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: comparing decimals. Two different fractions of large numbers can round to the same double. Also, a 32-bit product overflows.

**To compare fractions, multiply across in a wide enough type and never divide.**

## Problem

**Multiply two whole numbers given as strings of up to 400000 digits each.**

```text
Input   Output
1234    2644462
2143
```

Both numbers split into `12|34` and `21|43`. The high product is 252, the low one 1462, and the product of the sums 46 and 64 is 2944. So the middle part is 1230 and the answer is 2644462.

## Understand The Problem

- The numbers are text; no ordinary integer type can hold them.
- The two numbers may have very different lengths.
- Zero is written as a single `0`, and so is a zero product.

> **Note:** Some languages have a big integer type. It hides the whole idea; in an interview write the split yourself.

## Coming Up With The Solution

### Example 1: 58 times 47

High parts 5 and 4, low parts 8 and 7. High product 20, low product 56. Sums 13 and 11 give 143. The middle is 143 - 20 - 56 = 67. So the answer is 20·100 + 67·10 + 56 = 2726.

**Why this example?** Small numbers show the subtraction and the carry clearly.

### Brute force

Multiply every digit with every digit. With 400000 digits each that is 1.6·10^11 steps. Packing four digits into one cell still needs 10^10.

### Optimal

Write `a = ah·B + al` and `b = bh·B + bl`, where `B` is a power of ten. The product is `ah·bh·B² + (ah·bl + al·bh)·B + al·bl`. The middle bracket equals `(ah + al)(bh + bl) - ah·bh - al·bl`. So three products of half the length are enough, instead of four. Recurse until the pieces are short, then multiply directly. Carry only once, at the end.

## Writing The Solution

Read the input, call `multiply`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-long-ledger-numbers-pr-run]]

The time complexity is O(n^1.585) and the extra space is O(n).

Common mistake: Cutting the two numbers at different places, or losing the extra top piece of a sum when the length is odd.

**Saving one product out of four at every level changes the growth from n² to about n^1.585.**

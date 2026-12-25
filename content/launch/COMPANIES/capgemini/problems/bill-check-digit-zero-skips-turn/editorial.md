## Problem

**Find the check digit of every bill number by the shop's weighting rule.**

```text
Input   Output
1       1
40785
```

In 40785 the digits from the right are 5, 8, 7, 0 and 4. They give 5, 7, 3, nothing and 4, so the sum is 19 and one more makes 20.

## Understand The Problem

- Weights are given from the right end, not from the front of the number.
- A digit `0` adds nothing and leaves the turn with the next non-zero digit.
- A product such as `18` is replaced by `1 + 8`.

> **Note:** A bill number can be as large as 10^18, so a 32-bit integer is too small. Use `long long` in C++ and C, `long` in Java, and `BigInt` in JavaScript.

## Coming Up With The Solution

### Example 1: a number with two zeros

Take 3006. From the right, 6 gets weight 1 and gives 6. The two zeros are skipped. Digit 3 gets weight 2, the next turn, and gives 6. The sum is 12, so the check digit is 8.

**Why this example?** The two zeros sit between the digits. If they used up turns, digit 3 would get weight 1 and the answer would change.

### Brute force

Write the number as text, remove the zeros, reverse the rest and apply weights by position. It works well here and is a good way to check your loop.

### Optimal

Read the digits one at a time with `x % 10`, then drop that digit with whole division by 10. Keep a counter `turn`. When the digit is not zero, multiply it by `turn % 3 + 1`, add the sum of the digits of the product, and increase `turn`. Finally print `(10 - s % 10) % 10`, so that a sum ending in 0 gives 0 and not 10.

## Writing The Solution

Read the input, call `checkDigit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bill-check-digit-zero-skips-tu-run]]

The time complexity is O(t · digits) and the extra space is O(1).

Common mistake: Increasing the counter for zeros too, or printing 10 when the sum already ends in 0.

**Move a counter only when the thing it counts really happens.**

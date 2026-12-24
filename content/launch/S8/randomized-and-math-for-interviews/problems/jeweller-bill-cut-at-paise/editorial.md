## Problem

**Multiply two long decimal numbers exactly and cut the result at paise.**

```text
Input   Output
12.5    50.75
4.06
```

Without the points the numbers are 125 and 406, with three decimals between them. The product 50750 means 50.750.

## Understand The Problem

- A number may have no point, and then it has 0 decimals.
- Cutting means the third and later decimals are simply removed.
- The answer always shows two decimals, even `0.00`.

> **Note:** Machine decimals keep only a few digits, so they are not exact here.

## Coming Up With The Solution

### Example 1: cutting instead of rounding

Take weight 1.25 and rate 3.3. As whole numbers 125 × 33 = 4125, with 3 decimals, that is 4.125. Cutting gives 4.12, while rounding would give 4.13.

**Why this example?** The third decimal is 5, so cutting and rounding give different bills.

### Brute force

Use an exact decimal library with high precision and cut the result. It is correct, but interviewers usually ask you to do the multiplication yourself.

### Optimal

Remember the number of decimals in both inputs and remove the points. The digit at position i times the digit at position j belongs to place `i + j + 1` of an array of length `len(a) + len(b)`. Add all products, then carry from the right. Finally drop `decimals - 2` digits from the end, or add zeros if there are fewer than two decimals, and remove extra zeros in front.

## Writing The Solution

Read the input, call `billAmount`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:jeweller-bill-cut-at-paise-run]]

The time complexity is O(L²) and the extra space is O(L).

Common mistake: losing the zeros when the product is small, so that `0.05` is printed as `.5` or `5.00`.

**Multiply as whole numbers, place the point at the end.**

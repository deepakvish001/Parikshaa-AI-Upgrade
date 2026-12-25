## Problem

**How do you build a new price list from old prices and changes, and then add tax to every price?**

```text
Input        Output
3 10         120 40 200
100 50 200   132 44 220
20 -10 0
```

Adding the changes gives 120, 40 and 200. Ten percent more gives 132, 44 and 220, with nothing to round.

## Understand The Problem

- The first list pairs item `i` of `old` with item `i` of `change`.
- No price may fall below `1`.
- Tax is added to the new price, not to the old one, and rounded up.

> **Note:** the old lists are `const` and stay as they are.

## Coming Up With The Solution

### Example 1: one item that falls too far

Old price 15, change -40, tax 8. The sum is -25, so the new price is 1. With tax it is 1.08, which rounds up to 2. In whole numbers that is (1 * 108 + 99) / 100 = 2.

**Why this example?** it uses both the floor of one rupee and the upward rounding.

### Brute force

A plain loop over the positions with `push_back` does the job in one pass. `transform` says the same thing in one line and leaves no index to get wrong.

### Optimal

Make the result with the right size first, because `transform` writes into existing places. For the new prices use the form with two inputs: the range of `old`, the start of `change`, the start of the result and a lambda of two numbers returning `std::max(1, a + b)`. For the tax use the form with one input and capture `p` in the lambda. Rounding up without fractions: `(v * (100 + p) + 99) / 100`. The largest value is 2000000 times 200, which still fits in an int.

## Writing The Solution

Read the input, call `newPrices`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: writing into an empty vector with `result.begin()`, which has no room.

**transform turns each element, or each pair, into one new element.**

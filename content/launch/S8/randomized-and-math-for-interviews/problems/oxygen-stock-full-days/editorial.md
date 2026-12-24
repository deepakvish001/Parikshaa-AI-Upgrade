## Problem

**Find for how many full days a growing daily need can be met from a stock.**

```text
Input    Output
2        3
3 2 20   3
5 0 17
```

For the first ward the totals after 1, 2, 3, 4 days are 3, 8, 15, 24. The stock of 20 covers 3 days.

## Understand The Problem

- Day `i` needs `a + (i - 1)·d` cylinders.
- Only whole days count, so leftover cylinders are ignored.
- `d` may be 0, and then the answer is `b / a`, which can be 10^18.

> **Note:** The total for k days only grows with k, so the covered counts are all numbers from 0 up to the answer.

## Coming Up With The Solution

### Example 1: a small stock

Take a = 2, d = 3, b = 16. The needs are 2, 5, 8, 11. The totals are 2, 7, 15, 26, so 3 full days fit and 1 cylinder stays unused.

**Why this example?** The stock ends inside a day, which shows that a part of a day is not counted.

### Brute force

Subtract one day at a time. With a small need and a huge stock the loop runs for up to 10^18 days.

### Optimal

Binary search the answer between 0 and `b / a`. When `d > 0`, the days also satisfy `k(k-1)/2 ≤ b`, so `k` never passes 2·10^9 and `k(k-1)/2` fits in 64 bits. The test `k(k-1)/2 ≤ (b - k·a) / d` says the same as the cost test, with no large product.

## Writing The Solution

Read the input, call `fullDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:oxygen-stock-full-days-run]]

The time complexity is O(q log b) and the extra space is O(1).

Common mistake: trusting a floating point square root, or multiplying `d · k · (k-1)` directly.

**Before multiplying big numbers, bound them or move them to the other side as a division.**

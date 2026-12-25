## Problem

**Count pairs of landings whose route has average width at least T.**

```text
Input   Output
4 5     2
1 2 8
2 3 3
3 4 2
```

With T = 5 the values are +3, -2, -3 along the line. Only the routes 1–2 (+3) and 1–3 (+1) have a sum of zero or more.

## Understand The Problem

- The average counts stretches, not metres of length.
- Pairs are unordered and the two landings differ.
- An average equal to T is comfortable.

> **Note:** An average is at least T exactly when the sum of (w − T) is at least zero.

## Coming Up With The Solution

### Example 1: a short star

Centre landing with arms of widths 9, 2 and 6 and T = 5 gives values +4, -3, +1. Pairs of arms: 4 − 3 = 1, 4 + 1 = 5, −3 + 1 = −2. With the arms themselves +4 and +1, four routes are comfortable.

**Why this example?** A wide arm can rescue a narrow one, so arms cannot be dropped early.

### Brute force

Walk from every landing: O(n²), billions of steps for 70000 landings.

### Optimal

After subtracting T, a route is comfortable if its sum is at least zero. Take the centroid: every route through it is two sums a and b from the centroid with a + b ≥ 0. Sort all sums, count with two pointers, and subtract the same count inside each branch. Remove the centroid and repeat. Each node is in O(log n) levels.

## Writing The Solution

Read the input, call `wideRoutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:boat-routes-wide-on-average-run]]

The time complexity is O(n log² n) and the extra space is O(n).

Common mistake: cutting a walk as soon as its average falls below T; it can rise again.

**Turn an average condition into a sum condition by subtracting the target.**

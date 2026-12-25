## Problem

**For every r, count the loop-free charts on n compounds with exactly r compounds that no arrow enters.**

```text
Input   Output
3 1     15 9 1
```

Of the 25 charts on three compounds, 1 has no arrows, 9 have two raw compounds and 15 have one.

## Understand The Problem

- Every chart has a raw compound, because loops are not allowed.
- An arrow has c marks, so a pair with a fixed direction has q = c + 1 states.
- All n answers are printed.

> **Note:** A lonely compound counts as raw.

## Coming Up With The Solution

### Example 1: n = 2, c = 3

Choose 0 raw: all 7 charts. Choose 1: 2 · 4 = 8. Choose 2: 1. Exactly two raw: 1. Exactly one: 8 - 2 · 1 = 6, the two directions with three marks.

**Why this example?** It shows how a chart with two raw compounds is counted twice when you choose one.

### Brute force

Remove the raw layer and look at the next layer. This needs all sizes and all layers, about n³ steps.

### Optimal

Mark i raw compounds and leave the rest free: C(n,i) · q^(i(n-i)) · D(n-i) pairs. For n ≥ 1 the signed sum over i is 0, since each chart has at least one raw compound. Write i(n-i) as C(n,2) - C(i,2) - C(n-i,2). After division by i! · q^C(i,2) the relation is a product of two series equal to 1, so one inverse gives all D. The exact count for r is the sum over i ≥ r of (-1)^(i-r) · C(i,r) times the marked count, and that is one more convolution.

## Writing The Solution

Read the input, call `countCharts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:reaction-chart-raw-compounds-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: reducing the exponent n(n-1)/2 by the prime. Exponents live modulo the prime minus one.

**A power like q^(i(n-i)) is no obstacle: hide it in the divisor of the series.**

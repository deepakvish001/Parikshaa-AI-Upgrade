## Problem

**Count the circular plantings with no equal neighbours that use all k kinds.**

```text
Input   Output
4 3     12
```

With 3 kinds there are 2^4 + 2 = 18 proper circles of 4 beds. With 2 kinds there are 1 + 1 = 2. So the answer is 18 - 3 · 2 + 3 · 0 = 12.

## Understand The Problem

- The beds form a circle, so bed n and bed 1 are neighbours.
- All k kinds must appear.
- n can be 10^12, so only the exponent may depend on n.

> **Note:** If k > n the sum comes out as 0 by itself.

## Coming Up With The Solution

### Example 1: a triangle of beds

Take 3 beds and 3 kinds. All beds must differ, so there are 3! = 6 plans. The formula: 3 kinds give 8 - 2 = 6 circles, 2 kinds give 1 - 1 = 0, so the answer is 6.

**Why this example?** An odd circle shows that the sign of the second term matters.

### Brute force

Try all k^n plans. Already 20 beds and 4 kinds give 10^12 plans.

### Optimal

A circle of n beds with c kinds has (c - 1)^n + (-1)^n · (c - 1) proper plans. Inclusion-exclusion over the missing kinds: leave out k - c of them in C(k, c) ways and give the circle sign (-1)^(k - c). Each power costs about 40 multiplications, and there are k + 1 terms. Build the binomials one after another with inverses.

## Writing The Solution

Read the input, call `countGardens`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:clock-garden-every-flower-used-run]]

The time complexity is O(k log n) and the extra space is O(k).

Common mistake: using k · (k - 1)^(n - 1), which is for a straight line and lets bed n match bed 1.

**Count "at most these colours" first, then remove the unused ones.**

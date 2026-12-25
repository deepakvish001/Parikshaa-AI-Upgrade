## Problem

**Count the lists of clean settings that can be used one after another on n grams.**

```text
Input   Output
6       8
```

From 6 grams the empty log, four single cuts and three logs of two cuts are possible. Setting 4 is not clean, so [4] is missing. That makes 8.

## Understand The Problem

- The order of the settings matters: [2, 3] and [3, 2] are two logs.
- The lost dust never matters, because only the rounded weight counts.
- A log is possible exactly when the product of its settings is at most n.

> **Note:** `⌊⌊n / i⌋ / j⌋` is the same as `⌊n / (i · j)⌋`. This one fact carries the whole solution.

## Coming Up With The Solution

### Example 1: ten grams

Take n = 10. The products 1 to 10 have 1, 1, 1, 1, 1, 3, 1, 1, 1 and 3 logs. Product 6 has [6], [2, 3] and [3, 2]. Product 8 has only [2, 2, 2]. The sum is 14.

**Why this example?** It shows the second way to count: by the exact product.

### Brute force

Trying every setting for 10^9 grams is 10^9 steps for the first cut alone.

### Optimal

Let `F(x)` be the logs for x grams and `exact[v]` the logs with product v. A sieve fills `exact` for small v, because the last setting i takes product v to `v · i`. For a large x, count pairs (setting i, product v of the rest) with `i · v ≤ x`. Split them at √x: small i use `F(x / i)`, small v use the number of clean settings up to `x / v`. That number is `Σ μ(d) · ⌊x / d²⌋`. All arguments are quotients of n.

## Writing The Solution

Read the input, call `countLogs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:clean-cut-crystal-logbook-run]]

The time complexity is O(n^(2/3) · log n) and the extra space is O(n^(2/3)).

Common mistake: calling a setting clean when it is not a square itself. Settings 8 and 12 are not clean.

**A floor of a floor is one floor, so only about 2√n states exist.**

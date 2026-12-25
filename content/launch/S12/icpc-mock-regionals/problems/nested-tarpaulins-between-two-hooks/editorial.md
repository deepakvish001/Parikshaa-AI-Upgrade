## Problem

**Find the longest list of pegs where each lies strictly inside the triangle of the next.**

```text
Input   Output
5 10    3
5 8
5 2
12 3
3 3
5 4
```

The three pegs above the middle point of the base lie one over another, so their triangles nest. The other two pegs cannot be added.

## Understand The Problem

- Both hooks are fixed, only the peg changes.
- A peg on a side is not inside.
- Equal pegs never nest.

> **Note:** With y positive, a smaller angle at the left hook means a larger x/y. At the right hook it means a larger (L-x)/y.

## Coming Up With The Solution

### Example 1: two tarpaulins that share a side line

Take L = 6 and pegs (2, 2), (4, 4) and (3, 1). The first two have x/y equal to 1, so neither is inside the other. The peg (3, 1) has x/y = 3 and (L-x)/y = 3, both larger than for (2, 2), where they are 1 and 2. So the longest nest has 2.

**Why this example?** It shows the case where one angle is equal, which the sort order must treat with care.

### Brute force

Test every pair with three turn signs and take the longest path. This is quadratic, over 600 million tests.

### Optimal

A point is inside the triangle exactly when both angles at the base are smaller than those of the apex. So each peg is the pair x/y and (L-x)/y, and we need the longest chain that grows strictly in both. Sort by the first value upwards and, when equal, by the second downwards, so pegs with the same first value cannot be chained. Then take the longest strictly increasing subsequence of the second value with binary search. Compare two fractions by cross multiplying, which fits in 64 bits.

## Writing The Solution

Read the input, call `longestNest`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:nested-tarpaulins-between-two-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Using floating point. Two ratios may differ by only 10^-18 and look equal.

**With a fixed base, a triangle is two angles, and nesting is a chain in two keys.**

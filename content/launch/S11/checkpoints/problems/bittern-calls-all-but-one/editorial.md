## Problem

**Count the spots where at least n - 1 birds are heard.**

```text
Input    Output
4        3
10 2 1
12 2 1
11 2 1
11 2 3
```

One spot hears all four birds, and two more spots hear exactly three.

## Understand The Problem

- A bird is heard inside a diamond around its spot.
- A good spot misses at most one bird.
- The answer can be far too large to visit spot by spot.

> **Note:** The sets of spots that miss exactly bird `i` never overlap, so they can simply be added.

## Coming Up With The Solution

### Example 1: one diamond in the new numbers

A bird at (0, 0) with loudness 1 covers 5 spots. With u = p + q and v = p - q they satisfy -1 ≤ u ≤ 1 and -1 ≤ v ≤ 1. That square has 9 pairs, but only the 5 pairs where u and v are both odd or both even are spots.

**Why this example?** It shows the parity rule, which is easy to forget.

### Brute force

Visit every spot near the birds and test all birds. The area can be 10^16 spots.

### Optimal

Rotate with u = p + q and v = p - q. Each diamond becomes a square, and an intersection of squares is a rectangle given by four bounds. Count even and odd numbers on each side and take even times even plus odd times odd. Let A be this count for all birds and B(i) without bird i. The answer is A plus the sum of B(i) - A. Keep the largest two values of each bound: if bird i holds the best one, use the second.

## Writing The Solution

Read the input, call `countSpots`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bittern-calls-all-but-one-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: rounding the halves of negative numbers toward zero.

**Rotate diamonds into squares, then mind the parity.**

## Problem

**Count wires between masts of an n by m grid that have exactly k masts strictly inside.**

```text
Input   Output
2       8
3 3 1   131
4 5 0
```

In a 3 by 3 field a wire passes one mast only when its step has gcd 2. These are the 3 rows, 3 columns and 2 diagonals.

## Understand The Problem

- The number of masts inside a step (dx, dy) is gcd(dx, dy) - 1.
- A wire has no direction.
- The counts are large, so take them modulo 1000000007.

> **Note:** There are up to 500 fields.

## Coming Up With The Solution

### Example 1: one step length

In a 5 by 3 field with k = 1, so g = 2: vertical wires of length 2 give 5, horizontal ones 3 · 3 = 9. Slanted steps (2, 2) and (4, 2) have gcd 2: they fit in 3 and 1 places, each in two slopes, so 8. The total is 22.

**Why this example?** It shows the axis part and the doubled slanted part.

### Brute force

Test all pairs of masts, about 10^24 operations for the largest field.

### Optimal

Let g = k + 1. Straight wires are n(m - g) + m(n - g). For slanted ones take dx = ga, dy = gb with gcd(a, b) = 1, and double for the two slopes. Replace the gcd test by the sum of mu(d). The sum over a of (n - gda) is xn - gd x(x+1)/2 with x = (n-1)/g/d. Multiply the two such sums: three terms with d to the power 0, 1 and 2, so three prefix sums serve whole blocks.

## Writing The Solution

Read the input, call `countWires`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mast-wires-with-k-masts-betwee-run]]

The time complexity is O(V + q · (√n + √m)) and the extra space is O(V).

Common mistake: Cutting blocks where only one quotient changes, or letting a product of four large numbers overflow.

**Constant quotients, polynomial in d: keep a prefix sum per power.**

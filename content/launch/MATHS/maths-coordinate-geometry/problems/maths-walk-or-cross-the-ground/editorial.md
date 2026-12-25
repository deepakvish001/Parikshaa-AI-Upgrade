## Problem

**Count places reachable on the paths, only across the ground, and not at all.**

```text
Input   Output
5 5     2 2 1
2 3
3 4
-4 -2
6 0
0 -5
```

With d = 5, two places need at most 5 path steps, two more are within 5 in a straight line, and (6, 0) is 6 away both ways.

## Understand The Problem

- The gate is `(0, 0)`, so the differences are just `x` and `y`.
- Exactly `d` steps still counts as reachable.
- The three counts add up to `n`.

> **Note:** For a place straight east or north, both distances are equal, so it can never be in the middle group.

## Coming Up With The Solution

### Example 1: one place in each group

Take d = 10. Place (4, 5) needs 9 path steps. Place (6, 7) needs 13 on the paths, but 36 + 49 = 85 is at most 100. Place (8, 7) gives 113, more than 100.

**Why this example?** It shows all three outcomes with the same d.

### Brute force

Work out both lengths for every place with an exact square root. It is already one pass; the care is in doing it without decimals.

### Optimal

Since `(|x| + |y|)² = x² + y² + 2·|x|·|y| ≥ x² + y²`, the straight line is never longer than the path walk, so there are only three groups. If `|x| + |y| ≤ d` the place is in the first. Otherwise, as both sides are zero or more, `√(x² + y²) ≤ d` is the same as `x² + y² ≤ d²`. These values reach 2·10^18 and fit in 64 bits.

## Writing The Solution

Read the input, call `sortPlaces`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-walk-or-cross-the-ground-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: taking a square root in decimals, or forgetting the absolute value for places to the west or south.

**Manhattan is at least straight, and squares let you compare without roots.**

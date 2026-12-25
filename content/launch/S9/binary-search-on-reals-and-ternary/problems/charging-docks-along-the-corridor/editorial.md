## Problem

**Find the least range such that `k` docks on the corridor can reach every drop point.**

```text
Input   Output
3 1     5.000000000
0 3
8 3
4 0
```

A dock at 4 is exactly 5 away from the two raised points, so 5 is enough, and nothing smaller works with one dock.

## Understand The Problem

- `(x[i], y[i])` is a drop point; docks stand only where `y = 0`.
- One dock can serve many points.
- `R` can never be below the largest `y[i]`.

> **Note:** The dock positions are not printed.

## Coming Up With The Solution

### Example 1: two points and one dock

Take points (0, 0) and (6, 4) with one dock. At R = 4 the first allows docks from -4 to 4 and the second only at 6, so they do not meet. At R = 4.5 the second allows about 3.9 to 8.1, which meets -4.5 to 4.5. The answer is a little above 4.3.

**Why this example?** It shows that the higher point gets a narrower interval for the same range.

### Brute force

Try every way to group the points and find the best dock for each group. The number of groupings explodes after about ten points.

### Optimal

If range R works, every larger range works, so bisect on R. For a fixed R, point i is safe when a dock lies within `sqrt(R² − y²)` of its x. Now we need the fewest points that touch all these intervals. Sort by right end. Take the first interval, put a dock at its right end, and skip every interval that starts at or before it. Compare the count with k.

## Writing The Solution

Read the input, call `minRange`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:charging-docks-along-the-corri-run]]

The time complexity is O(n log n · 55) and the extra space is O(n).

Common mistake: sweeping the points in order of x. A high point has a narrow interval, so a later point can end first.

**Fix the radius, turn points into intervals, and stab them by right end.**

## Problem

**Add up the cheapest cost of changing one layout into another over all ordered pairs of layouts.**

```text
Input   Output
2 3     28
5 2
```

The three layouts need 2, 5 and 7 for their three pairs. Both orders count, so the answer is 2 · (2 + 5 + 7) = 28.

## Understand The Problem

- A price belongs to an inner point, not to a mat.
- One point can be turned several times on the way from `A` to `B`.
- The number of layouts is huge; only the final sum is taken modulo `998244353`.

> **Note:** A yard with an odd number of cells has no layout, and then the sum is empty.

## Coming Up With The Solution

### Example 1: one row line of a yard with 4 columns

In layout A the line cuts standing mats in columns 1 and 3. The signed counts at the three points are 1, 1, 2. In layout B it cuts columns 2 and 4, with counts 0, -1, -1. The points need 1, 2 and 3 turns.

**Why this example?** It shows that the signs matter and that a point may need more than one turn.

### Brute force

Build all layouts and search from each one. Even 8 by 8 cells have about 13 million layouts, so this is hopeless.

### Optimal

Give each inner point the signed count of standing mats cut by its row line to the left, plus in odd and minus in even columns. A turn at the point changes only this count, by one. So at least `|difference|` turns are needed there. They are also enough: while the layouts differ, among the points where the counts differ, one with the most extreme height can be turned in the right direction. So every point is on its own. A profile DP gives `F[k][mask]`, the ways to fill `k` rows with `mask` sticking out. By symmetry the part below has `F[r - k][mask]` ways. The mask alone fixes all counts on the line. Group the products by count and sum `x · y · (b - a)` over pairs of values, twice.

## Writing The Solution

Read the input, call `turningCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:turmeric-yard-turning-mats-run]]

The time complexity is O(r · c · S), S ≤ 1716 border states inside a row and the extra space is O(r · S).

Common mistake: paying a point only once when two layouts differ there. In the middle of a large yard several turns are needed.

**When every move changes one number by one, the distance is a sum of differences, and all pairs become easy.**

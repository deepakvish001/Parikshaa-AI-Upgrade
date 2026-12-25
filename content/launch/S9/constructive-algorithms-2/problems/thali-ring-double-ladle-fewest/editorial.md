## Problem

**Find the pair values that turn a into b with the least total absolute value.**

```text
Input     Output
4         YES
5 5 5 5   3 0 -2 0
8 8 3 3
```

With x[4] = 0 the values are 3, 0, −2 and 0. Moving t away from 0 only raises the effort.

## Understand The Problem

- `x[i]` changes plates `i` and `i+1`, and `x[n]` changes plates `n` and `1`.
- Values may be negative.
- The effort counts sizes, not signs.

> **Note:** Plate i gets x[i−1] + x[i] = b[i] − a[i], so fixing x[n] fixes all values.

## Coming Up With The Solution

### Example 1: a triangle of plates

Three plates must gain 3, 5 and 4. Set x[3] = t: x[1] = 3 − t, x[2] = 2 + t, x[3] = 2 − t. So t = 2 − t, t = 1, and the values are 2, 3, 1.

**Why this example?** With an odd circle the value comes back negated, so only one t works.

### Brute force

Try every integer t in a wide range. The range is about 10^13 here, so it is hopeless.

### Optimal

Write d[i] = b[i] − a[i] and c[i] = d[i] − c[i−1], with c[0] = 0. Then x[i] = c[i] − t or c[i] + t by turns. For odd n, closing the circle gives 2t = c[n], which must be even. For even n it needs c[n] = 0, and every t works. The effort is then a sum of distances from t to n points, smallest at their median.

## Writing The Solution

Read the input, call `ladlePlan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:thali-ring-double-ladle-fewest-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: taking t = 0 because it is valid. It is rarely the cheapest.

**One free choice on a circle turns building into minimising over one number.**

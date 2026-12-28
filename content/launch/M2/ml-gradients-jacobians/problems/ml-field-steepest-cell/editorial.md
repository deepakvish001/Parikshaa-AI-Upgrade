## Problem

**From a grid of heights find the east and north slope at every pole and name the pole with the longest gradient.**

```text
Input      Output
1          2.000000 2.500000 3.000000
2 3 2 5    7.000000 5.000000 3.000000
10 14 20   0.000000 2.000000 2.000000
10 24 30   0.000000 2.000000 2.000000
           1 0
```

Row 1, column 0 is an end pole: it uses one spacing, (24 − 10) / 2 = 7, and no other pole comes near that.

## Understand The Problem

- The column index runs east, the row index runs north.
- Middle poles look two spacings wide, end poles only one.
- A tilted plane makes many poles equal; then the first in reading order is the answer.

> **Note:** Rounding can make two equal steepness values differ in the last digit. That is why the statement gives a margin, and the largest value is found before the first pole is chosen.

## Coming Up With The Solution

### Example 1: a strip of land

One row of heights 3, 7, 5, dx = 2. The left end gives (7 − 3) / 2 = 2, the middle (5 − 3) / 4 = 0.5, the right end (5 − 7) / 2 = −1. There is one row only, so all north slopes are 0. The steepest pole is column 0.

**Why this example?** It shows both kinds of poles and a direction with a single pole.

### Brute force

Visit every pole, look up its neighbours in both directions with checks at the edges, and divide. It is simple and right, but Python handles 20,000 poles one by one.

### Optimal

Subtract whole shifted tables. Along axis 1 use dx, along axis 0 use dy; the first and last column or row get their one-sided difference. An axis of length 1 gets zeros. Then take the length of the gradient at every pole, find the largest, and return the first pole within the margin.

## Writing The Solution

Read the input, call `field_slopes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r * c) and the extra space is O(r * c).

Common mistake: Reading the first index as x. On a square grid with equal spacing nothing looks wrong, yet the two tables are swapped.

**Before you subtract, say aloud which way each index walks.**

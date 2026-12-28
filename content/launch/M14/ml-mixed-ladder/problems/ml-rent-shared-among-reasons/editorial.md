## Problem

**Share the gap between a flat's rent and the usual rent among the multipliers, as the average over all orders of changing them.**

```text
Input     Output
2         200.000000 300.000000
1 2 100   50.000000
1 1       -100.000000
2 3
2 1 50
2
3
0
```

From 1, 1 to 2, 3 with base 100, the first reason adds 100 or 300 and the second 200 or 400, so the shares are 200 and 300.

## Understand The Problem

- The shares of a row add up to its gap, whatever the signs.
- A reason that does not change has share 0.
- With a 0 in `usual` a reason may matter only in some orders.

> **Note:** This is the only sharing rule that is complete, treats equal reasons alike and gives nothing to a reason that never changes the rent, when it must also add over sums of models.

## Coming Up With The Solution

### Example 1: three equal reasons

Base 80, usual 1 1 1, flat 2 2 2. By symmetry each share is (640 - 80) / 3 = 186.67. The area: change 1 times the area of (1 + s)² from 0 to 1, which is 7 / 3, times 80: again 186.67.

**Why this example?** The same number comes from the orders and from the area.

### Brute force

Go through every set of reasons that may come before j. With 60 reasons there are more than 10^17 sets.

### Optimal

Give each slip a random moment. Given that slip j comes at s, the others have come with chance s each, independently, so the average of a product is the product of the averages: each factor is `usual` + s · change. Integrate over s. The integrand is a polynomial of degree n - 1, and Gauss points are exact up to degree 2q - 1 with q points, so n // 2 + 1 are enough. Products from the left and from the right give all but one factor for every j together.

## Writing The Solution

Read the input, call `share_the_gap`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(f · n^2) and the extra space is O(f · n^2).

Common mistake: Dividing the full product by factor j. A factor can be 0 at a moment, and near 0 the division loses digits.

**A random order is only a set of random moments, and moments are independent.**

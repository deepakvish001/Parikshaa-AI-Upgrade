## Problem

**Find the weights that make half the squared error plus a price on the size of each weight the smallest, when the columns are orthogonal.**

```text
Input     Output
1         1 2.500000000 0.000000000 -0.375000000
4 3 2
1 1 2
1 -1 2
1 1 -2
1 -1 -2
3 1 2 6
```

The products of the columns with `y` are 12, -2 and -8. Taking the price 2 off each size leaves 10, 0 and -6, and the squared lengths are 4, 4 and 16.

## Understand The Problem

- The first printed number counts the weights that are exactly 0.
- The columns can have different lengths, so each weight is divided by its own squared length.
- A product equal to the price gives 0.

> **Note:** A price on the squares, as in ridge, only makes weights smaller. A price on the sizes also throws some out, so the answer says which causes do not matter.

## Coming Up With The Solution

### Example 1: two causes

Columns (2, 0) and (0, 1), y = (3, -4), price 2. The products are 6 and -4. After the price they are 4 and -2. Dividing by 4 and 1 gives 1 and -2.

**Why this example?** One weight is negative and the lengths differ, the two places where a quick formula goes wrong.

### Brute force

For each weight, find the lowest point for positive and for negative values and compare them with 0. It is right, but plain loops over 2,048 rows and 32 columns do slowly what one matrix product does.

### Optimal

Opening the square leaves no term with two different weights, so each one has its own small cost. On the positive side the slope is the squared length times the weight, minus `r`, plus the price. It is zero at `(r - lam) / length`, which counts only if it is positive. The negative side is the mirror image. Between them the corner at 0 wins.

## Writing The Solution

Read the input, call `snap_weights`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d) and the extra space is O(d).

Common mistake: Dividing `r` by the squared length first and then taking off the whole price. The price must be divided too.

**Take the price off the size, stop at 0, and give the sign back.**

## Problem

**Find new columns for each leaf whose plain dot product equals `(x·z + c)^2` for every pair.**

```text
Input        Output
2            1.000000 4.000000 2.828427 2.000000 4.000000 2.000000
2 2 2.0000   9.000000 1.000000 4.242641 6.000000 2.000000 2.000000
1.00 2.00    9.000000 -3.000000 0.500000
3.00 1.00
1 1 0.5000
-3.00
```

The first leaf (1, 2) with c = 2 gets the squares 1 and 4, the product 2 times 1.414214, the measures times the root of 4, and 2.

## Understand The Problem

- With `d` measures there are `d` squares, `d(d-1)/2` products, `d` plain columns and one constant.
- The columns of one leaf use only that leaf and `c`, never another leaf.
- With `c = 0` the last columns are zero, but they are still printed.

> **Note:** This is why a kernel is useful. The short formula costs `d` steps a pair, while the columns grow like `d` squared.

## Coming Up With The Solution

### Example 1: one leaf against another

Take x = (2, 1), z = (1, 3), c = 1. The formula gives (2 + 3 + 1)^2 = 36. The squares give 4·1 + 1·9 = 13. The products give 2·(2·3) = 12. The plain measures give 2·(2 + 3) = 10. The constant gives 1. In all 36.

**Why this example?** All four kinds of term are there and none is zero, so a wrong factor shows at once.

### Brute force

List all ordered pairs of measures, with the root of c as one more measure, and join equal products. It is right, but it handles one leaf and one pair at a time.

### Optimal

Open the square: `(Σ x_i z_i)^2 + 2c Σ x_i z_i + c^2`. The first part holds each square once and each pair i < j twice. A factor f in the sum must come from both leaves, so each gets √f. That gives 1, √2, √(2c), and for the constant the root of c squared, which is c. NumPy builds the pairs with two index arrays.

## Writing The Solution

Read the input, call `leaf_columns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d^2) and the extra space is O(n d^2).

Common mistake: Putting the whole factor 2 into the columns. Both leaves bring it, so the dot product would hold 4.

**What stands in the sum as f stands in each column as √f.**

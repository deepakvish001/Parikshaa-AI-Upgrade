## Problem

**Turn ready-made random numbers into starting weights with the variance that the rule asks for.**

```text
Input                                  Output
2                                      0.50000000 -1.00000000 0.25000000 0.00000000 1.50000000
xavier normal 3 5                      0.10000000 0.20000000 -0.30000000 0.50000000 -0.50000000
1.0000 -2.0000 0.5000 0.0000 3.0000    1.00000000 0.00000000 0.00000000 -0.40000000 0.60000000
0.2000 0.4000 -0.6000 1.0000 -1.0000   -1.00000000 -0.50000000 0.00000000
2.0000 0.0000 0.0000 -0.8000 1.2000    1.00000000 0.50000000 0.80000000
lecun uniform 2 3
0.0000 0.2500 0.5000
1.0000 0.7500 0.9000
```

In case 1 there are 5 inputs and 3 outputs, so the variance is 2 / 8 = 0.25 and every raw number is halved.

## Understand The Problem

- The table has one row for each output, so its row count is `n_out`.
- The rules give a variance; the numbers are scaled by its square root.
- The even form is moved to be around zero before it is stretched.

> **Note:** An output is a sum of `n_in` products. The variances of the products add up, so the sum has variance `n_in` times `v`. The `lecun` rule makes that 1. The `he` rule makes it 2, because ReLU then throws half away.

## Coming Up With The Solution

### Example 1: four inputs

Take `lecun` with 4 inputs. The variance is 0.25. A normal raw number 1.2 becomes 0.6. For the even form a = the root of 0.75, about 0.866, so raw 0.75 becomes 0.5 times 0.866 = 0.433.

**Why this example?** It shows the same variance used in two different ways.

### Brute force

Two loops over rows and columns, changing one number at a time. It is right, only slower and longer.

### Optimal

Read the two sizes from the shape. Work out `v`. For `normal` multiply the whole array by the root of `v`. For `uniform` turn the range 0 to 1 into -1 to 1 with "double, take away 1" and multiply by `a`.

## Writing The Solution

Read the input, call `start_weights`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n_out · n_in) and the extra space is O(n_out · n_in).

Common mistake: Swapping rows and columns. On a square table nobody notices, and on any other table the volume is wrong.

**More inputs, quieter weights.**

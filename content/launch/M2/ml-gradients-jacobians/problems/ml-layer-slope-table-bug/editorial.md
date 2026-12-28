## Problem

**Repair a program that fills the table of slopes of a small layer, so that the shape, the numbers and the inputs are all right.**

```text
Input    Output
1        2 3
2 3      1.000000 2.000000 0.000000
1 2 0    0.000000 -0.419974 1.259923
0 -1 3   0.000000 0.000000 0.000000
0 1
0 0 0
```

The second row is 0.419974 times (0, −1, 3), because output 2 sits at tanh(1), and the table has 2 rows for 2 outputs.

## Understand The Problem

- Row `i` belongs to output `i`, column `j` to input `j`.
- The first output line is the shape, so a table on its side is seen at once.
- `x` is printed after the call: it must not have moved.

> **Note:** `ahead = x` gives the same array a second name. Writing through one name changes what the other shows.

## Coming Up With The Solution

### Example 1: a layer with one input

Take y = tanh(x) at x = 0 with H = 0.1. The broken program compares tanh(0.1) = 0.0997 with tanh(0), because stepping down from 0.1 lands on 0 again. It divides by 0.2 and gets 0.498. The right pair, 0.1 and −0.1, gives 0.997.

**Why this example?** With one input the shape is right by luck, so the halving stands alone.

### Brute force

Skip the nudges. The slope of tanh is 1 minus its square, so each entry is that number times the weight. This also checks the repair.

### Optimal

Two repairs. Take `x.copy()` for the step up and again for the step down, so the points are 2H apart and x stays as it was. Make the table with one row for each output, and write the result of input j into column j, because one nudge tells how every output reacts to that input.

## Writing The Solution

Read the input, call `slope_table`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m * n^2) and the extra space is O(m * n).

Common mistake: Doubling the result instead of finding the reason. That is a one-sided slope, and its error is many times the tolerance where tanh bends.

**One nudge fills one column, and it nudges a copy.**

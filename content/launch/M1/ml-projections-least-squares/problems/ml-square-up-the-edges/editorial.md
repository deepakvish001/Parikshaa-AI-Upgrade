## Problem

**Turn the columns, from left to right, into directions of length 1 that stand at right angles, and drop the columns that bring nothing new.**

```text
Input   Output
2       2 0 2
2 3     0.600000 -0.800000
3 6 1   0.800000 0.600000
4 8 7   1 1
1 2     -1.000000
0 -5
```

Column 0 is (3, 4) with length 5, so it becomes (0.6, 0.8). Column 1 lies on the same line and leaves nothing. Column 2 leaves (-2.72, 2.04), and divided by 3.4 that is (-0.8, 0.6).

## Understand The Problem

- The clean columns span exactly what the first columns span, at every step.
- The sign follows the rest, so there is only one right answer.
- With `m` rows at most `m` columns can be kept.

> **Note:** This is the **Gram-Schmidt** method. The numbers it takes away and the lengths of the rests make a triangular table R, and the kept columns are A = Q R.

## Coming Up With The Solution

### Example 1: two edges

Columns (0, 2) and (3, 5). The first becomes (0, 1). The dot product with the second is 5, so 5 · (0, 1) goes and (3, 0) is left. Its length is 3, and the clean edge is (1, 0).

**Why this example?** The second column is longer than the first, but only its rest matters.

### Brute force

Exact fractions give the same without any rounding, but the fractions grow longer with each column.

### Optimal

Keep the clean columns in one array Q. For a new column the shadows on all of them are Q(Qᵀa): two small products. Do it a second time on the rest to wipe out rounding. Then compare with the length of the column itself and scale.

## Writing The Solution

Read the input, call `square_up`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m · n^2) and the extra space is O(m · n).

Common mistake: One fixed limit for all columns. A rounding error of a column of length 10⁹ is larger than a real edge of length 10⁻⁸.

**Subtract the shadows, judge the rest by its own column, then scale.**

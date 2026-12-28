## Problem

**Run a layer with a thin trained fix beside its frozen matrix, fold the fix in, and say how big it is and what rank it has.**

```text
Input            Output
1                5 1
2 3 1 1 2        9.000000000 18.000000000
1.00 0.00 0.00   3.000000000 0.000000000 2.000000000
0.00 1.00 0.00   4.000000000 1.000000000 4.000000000
1 0 1
1
2
1.00 2.00 3.00
```

W x is (1, 2). A turns the input into one number, 4, and B with the factor 2 spreads it to (8, 16). Together (9, 18), and the merged matrix gives the same.

## Understand The Problem

- Inputs are rows of `X`, while the formula speaks about a column.
- The factor is `alpha / r`, so changing `r` does not by itself change the strength.
- The rank is that of the product, not of `A` or `B`.

> **Note:** For a layer of 4096 by 4096 and `r` 8 the fix has 65,536 numbers in place of 16.8 million.

## Coming Up With The Solution

### Example 1: a fix that does nothing

Let A have the rows (0, 0) and (1, 2), and B the only row (1, 0). B takes only the first row of A, which is zero. Both have rank 1, but the product is (0, 0) with rank 0.

**Why this example?** It shows that even the smaller of the two ranks can be too large.

### Brute force

Build the merged matrix number by number, use it on every input, and find the rank by elimination with fractions. It is exact but slow in plain Python.

### Optimal

Turn the formula around for rows: `X` times `W` transposed, plus the factor times `X`, `A` transposed, `B` transposed, from left to right. That order never builds a big matrix for the fix. For the merged matrix add the scaled product to `W` once. The product holds whole numbers, so its rank is found safely from its singular values.

## Writing The Solution

Read the input, call `small_fix`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · out · in + out · in · min(out, in)) and the extra space is O(out · in).

Common mistake: Answering `r` for the rank. `r` is only an upper limit, and training may use fewer directions.

**The fix goes through a narrow middle of size `r`, so it is cheap to train and can still be folded back into one matrix.**

## Problem

**Find the law of frequencies behind each kernel, turn the given draws into frequencies, and get the ridge predictions without a table of all pairs.**

```text
Input              Output
2                  0.49999788
1 1 1 1 city 1 1   0.76923890
0 2
1.0472
0.75
1 1 1 1 peak 1 1
0 2
1
0.75
```

For city the law is the Cauchy law with scale gamma. A quarter of it lies above gamma, so the draw 0.75 gives frequency 1.

## Understand The Problem

- Each entry of `U` gives one frequency for one column.
- The frequencies of one row of `U` belong to one wave.
- `lam` is added once to the diagonal and is not multiplied by `n`.

> **Note:** The new kernel has a rank of at most 2D, so the big system holds no more than 2D useful directions.

## Coming Up With The Solution

### Example 1: one wave

Take one wave of frequency 1 and known rows at 0 and at 3.1416, with y 1 and -1. The cosines are 1 and -1, the sines are about 0. With lam 1 the weight of the cosine is (1 + 1) / (2 + 1) = 0.6667. A new row at 0 gets 0.6667.

**Why this example?** The answer needs one division where the pair table would need a 2 by 2 system.

### Brute force

Fill the table of all pairs and solve it. For 20,000 rows the table alone takes 3.2 GB.

### Optimal

The square kind is the wave average of a normal law with variance 2 gamma. The city and peak kinds are partners: the Cauchy law with scale gamma gives city, and the two-sided exponential law with scale gamma gives peak. Invert each distribution function at the draws. Then split the cosine of a difference: cos a cos b + sin a sin b. Each row becomes 2D numbers divided by the root of D, and the predictions are those of ridge on these columns, a system of size 2D.

## Writing The Solution

Read the input, call `wave_predict`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n D (d + D) + D^3) and the extra space is O(n D).

Common mistake: Taking the law with the same shape as the kernel. Only the normal keeps its shape, and even there the width turns over.

**A kernel of a difference is an average of waves, and waves split into columns.**

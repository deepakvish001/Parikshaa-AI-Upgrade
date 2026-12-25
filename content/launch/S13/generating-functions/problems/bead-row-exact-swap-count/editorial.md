## Problem

**Count the rows of the given beads whose number of wrong pairs is exactly k.**

```text
Input   Output
3 4     2
2 1 1
```

Among the 12 rows of the beads 1, 1, 2, 3, only 3 1 2 1 and 2 3 1 1 have four wrong pairs.

## Understand The Problem

- A swap of neighbours repairs at most one wrong pair, so swaps and wrong pairs are the same number.
- Beads of one shade never form a wrong pair.
- `c_i` may be far larger than `k`.

> **Note:** The total number of beads can be 10^14.

## Coming Up With The Solution

### Example 1: two beads of shade 1 and one of shade 2

The product for 3 beads divided by the product for 2 beads leaves (1 - x³) / (1 - x) = 1 + x + x². So 0, 1 and 2 swaps have one row each: 112, 121, 211.

**Why this example?** The three rows are easy to list and match the series.

### Brute force

Build the row from the left and remember what is left of every shade. The number of such states explodes.

### Optimal

Put n different beads one after another: the i-th can make 0 to i - 1 new wrong pairs. This gives the product of (1 - x^i) / (1 - x). Numbering the c equal beads of one shade multiplies the series by the same product for c, so divide it out. Now (1 - x^i) has the power (1 if i ≤ n) minus the number of shades with c_j ≥ i. The log derivative S is a sum over multiples. Solve i · f_i = sum of s_j · f_(i-j) by halving the range and giving the left half to the right half with one convolution.

## Writing The Solution

Read the input, call `countRows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bead-row-exact-swap-count-run]]

The time complexity is O(m + k log² k) and the extra space is O(m + k).

Common mistake: letting the first product run up to k when there are fewer than k beads. Then rows appear that do not exist.

**Turn a long product into a sum with the logarithm, then come back with one online convolution.**

## Problem

**How do you average the live pixels around every pixel of a photo, for any `k`?**

```text
Input   Output
1       2 2
2 2 1   2 2
1 2
3 4
```

With `k = 1` each square of a 2 by 2 picture is the whole picture, so all four become the floor of 10 / 4.

## Understand The Problem

- The square is cut at the border, so the divisor differs from pixel to pixel.
- Dead pixels add nothing and are not counted, but they receive a value.

> **Note:** compute the sum and the count the same way.

## Coming Up With The Solution

### Example 1: filling a hole

One row `6 -1 -1 20` with `k = 1`. The squares hold `6 -1`, `6 -1 -1`, `-1 -1 20` and `-1 20`. Live sums are 6, 6, 20, 20 and each count is 1. The result is `6 6 20 20`.

**Why this example?** dead pixels are filled, and the border divisor is not 3.

### Brute force

Gather each square in a loop. With `k` near the picture size every pixel reads the whole picture, about `4 * 10^8` reads for `20000` pixels.

### Optimal

Let `table[i][j]` be the sum of the first `i` rows and `j` columns, with a zero row and column in front. A rectangle is then bottom-right minus top-right minus bottom-left plus top-left. Build the four index arrays with `np.maximum` and `np.minimum`, so nothing leaves the picture, and `np.ix_` returns a full grid for each corner. Do it once for values with dead ones set to `0`, once for the live mask. Divide with `//`, guarding against a zero count, and choose `-1` with `np.where`.

## Writing The Solution

Read the input, call `soften`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r * c) and the extra space is O(r * c).

Common mistake: using a fixed divisor, or letting `-1` enter the sum.

**A filter with a big window is a prefix table and four corners.**

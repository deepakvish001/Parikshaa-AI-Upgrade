## Problem

**Fold a flat strip into a photo array of shape `(H, W, C)` and find the mean of each channel.**

```text
Input                 Output
2                     1 2 3
1 2 6 0 1             150.000000 50.000000 20.000000
200 40 10 100 60 30   100 60 30
3 2 6 1 1             3 2 1
5 10 15 20 25 45      20.000000
                      20
```

In case 1 there are 6 numbers for 2 pixels, so each pixel has 3. The pixels are (200, 40, 10) and (100, 60, 30), and the means are 150, 50 and 20.

## Understand The Problem

- The first index is the row, the second is the column, the third is the channel.
- `C` is the length of the strip divided by the number of pixels.
- A grey photo here still has three axes; the last one has length 1.

> **Note:** Other programs keep the channels first, as `(C, H, W)`. Always ask which order an array uses before you touch it.

## Coming Up With The Solution

### Example 1: a tiny grey photo

The strip 3, 9, 6, 2 with 2 rows and 1 column has 4 / 2 = 2 numbers for each pixel. It would be (3, 9) and then (6, 2), with means 4.5 and 5.5. With 2 rows and 2 columns the same strip has one channel: row 0 is 3, 9 and row 1 is 6, 2, with mean 5.

**Why this example?** It shows that the numbers never move; only the way we count them changes.

### Brute force

Run three loops over rows, columns and channels and take the next number each time. It is correct, but 200,000 steps in plain Python are slow next to one NumPy call.

### Optimal

The number of channel k at row r and column c sits at place (r · W + c) · C + k of the strip. That is how `reshape` counts, with the last index fastest. So one reshape gives the photo without moving a number. The mean over axes 0 and 1 leaves one value for each channel.

## Writing The Solution

Read the input, call `strip_to_grid`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(HWC) and the extra space is O(HWC).

Common mistake: Reshaping to `(C, H, W)` or `(W, H, C)`. Both run without an error, because the count of numbers is the same, but the picture is scrambled.

**Reshape is only right when the last index is the one that changes fastest in the strip.**

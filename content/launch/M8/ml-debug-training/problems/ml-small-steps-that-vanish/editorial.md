## Problem

**Repair a momentum training loop so that all its arithmetic really happens in real numbers.**

```text
Input                    Output
2                        2.50000000
1 1 1 0.2500 0.00 0.00   -1.00000000
2                        4.00000000
64 -3.00                 3.00000000
1 1 1 0.2500 0.00 0.00   2.00000000
2                        16.00000000
192 5.00
```

Grey 64 is x = -0.5. The guess is -1, the error 2, so the weight goes from 2 to 2.5 and the bias from 0 to -1.

## Understand The Problem

- `uint8` holds only 0 to 255. There 64 − 128 becomes 192, a very bright pixel.
- `np.zeros_like(w)` copies the type of `w` too, so a speed made from whole weights holds whole numbers.
- Python floats such as `b` and `u` were never hurt, so the bias learned.

> **Note:** NumPy refuses `w -= step` when `w` is whole and `step` is real. Writing with `v[:] = ...` cuts the decimals without a word.

## Coming Up With The Solution

### Example 1: a speed of -0.7 with momentum 0.9

The whole-number array stores -0.7 as 0. In the next step 0.9 · 0 is 0 again, so the lost push does not even add up. In floats the second push of the same size gives -1.33.

**Why this example?** It shows that waiting longer does not help.

### Brute force

Plain Python numbers never have this fault, but the loops over photos and pixels are slow.

### Optimal

Change the photos with `astype(np.float64)` before taking 128 away, and the weights before the speed is made from them. The rest of the loop is right.

## Writing The Solution

Read the input, call `train`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(steps · n · d) and the extra space is O(n · d).

Common mistake: Making `w` a float only after the speed was made from it, or after the subtraction was done.

**Look at the types of your arrays before you look at your formulas.**

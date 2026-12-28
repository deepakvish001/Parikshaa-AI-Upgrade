## Problem

**Fit a ruler of 256 marks to the data, store the nearest mark of every value, and read the values back.**

```text
Input                   Output
1                       0.020000000 50
3                       0 67 255
-1.0000 0.3330 4.1000   -1.000000 0.340000 4.100000
```

The width is 5.1, so the marks are 0.02 apart and 0 sits on mark 50; the value 0.333 is 16.65 gaps from 0 and goes to mark 67, read back as 0.34.

## Understand The Problem

- The scale is a real number; the zero point and the codes are whole numbers.
- The ruler always holds 0, even when the data does not.
- The value read back is at most about half a gap away from the true one.

> **Note:** Zero has its own mark because models are full of exact zeros, from padding and from ReLU. If 0 came back as 0.004, that small error would be added thousands of times.

## Coming Up With The Solution

### Example 1: three warm days

Values 10, 20 and 51. The low end is widened to 0, so the width is 51, the scale is 0.2 and the zero point 0. The codes are 50, 100 and 255, and all three are read back exactly.

**Why this example?** The data does not hold 0, so it shows what the widening does.

### Brute force

Go over the values one by one and round each of them in a Python loop. It is right, and slow only because every step is Python.

### Optimal

Find both ends with `min` and `max`, and widen them to hold 0. If they are equal, everything is 0: use scale 1 and zero point 0. Otherwise compute the scale, then the zero point as one rounded number. Now `x / scale` works on the whole array; round it, add the zero point and clip. For the way back, take the zero point off first and then multiply.

## Writing The Solution

Read the input, call `ruler_codes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Rounding `(x - lo) / scale`. That measures from the low end, which may lie between two marks, so some codes are one off and 0 is no longer exact.

**Round the zero point once, and let every value be measured from it.**

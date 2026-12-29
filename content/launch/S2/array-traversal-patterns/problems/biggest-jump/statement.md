**Find the biggest change between two neighbouring readings:** the largest `|a[i] - a[i - 1]|`.

The readings are positions from a sensor, in micrometres, positive above a zero mark and negative below. A jump up and a jump down of the same size are equal: from `500` to `-300` is `800`, and so is from `-300` to `500`.

Write the function `biggestJump(a)`. It gets the array `a` and returns the biggest value. The surrounding program prints it.

There are always at least 2 readings. Every reading fits in a 32-bit `int`, but a jump may not: from `-2000000000` to `2000000000` is `4000000000`. If all readings are equal, the answer is 0.

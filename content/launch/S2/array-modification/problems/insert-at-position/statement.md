Insert a new value `x` as the `p`-th element and **print all `n + 1` values**.

The values are heights of `n` plants in a row, left to right; 2 can be the same. Every plant from place `p` onwards moves one place right, and the new one fills the gap.

Write the function `insertAt(a, size, p, x)`. The array `a` has `size + 1` boxes: the first `size` hold the heights and the last is free. Change `a` **in place** so that `x` becomes the `p`-th value and every value from the `p`-th onwards moves one box right. It returns nothing. The surrounding program prints all `size + 1` boxes with single spaces.

`p` counts from 1. `p = 1` is the left end, and `p = n + 1` is after every old value.

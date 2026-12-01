Lakshmi runs a plant nursery in Mysuru. On the front bench she keeps a row of `n` flower pots, and she writes down the height of each plant in centimetres, from the left end of the bench to the right. Two plants can have the same height.

A new pot arrives with a plant of height `x`. Lakshmi wants it to be the `p`-th pot from the left. She slides every pot from place `p` onwards one place to the right, and puts the new pot in the gap. The bench has room for exactly one more pot.

**Print the heights of all `n + 1` pots after the new pot is in place.**

Write the function `insertAt(a, size, p, x)`. The array `a` has `size + 1` boxes: the first `size` hold the heights and the last box is free. Change `a` **in place** so that `x` becomes the `p`-th value and every value from the `p`-th onwards moves one box to the right. The function returns nothing. The program around it reads the input, calls your function, and prints all `size + 1` boxes on one line with single spaces.

`p` counts from 1. `p = 1` puts the new pot at the left end, and `p = n + 1` puts it at the right end, after every old pot.

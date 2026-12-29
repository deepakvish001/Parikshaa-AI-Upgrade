**Print the value of `a` closest to the target `t`.** On a tie, print the **smaller** value.

The values are positions where robots stopped on a rail, in micrometres from the start line. Positions and `t` can be negative. The **gap** of a robot is `|a[i] - t|`, and the smallest gap wins.

Write the function `nearestToTarget(a, t)`. It gets the array `a` and `t`, and returns that value. The surrounding program prints it.

There is at least 1 robot. Every position and the target fit in a 32-bit `int`, but a gap may not: from `-2000000000` to `2000000000` is `4000000000`.

**Count the different chime wheels, modulo 1000000007.**

A wheel has `n` small bells fixed at equal gaps round a circle. Each bell is cast from one of `k` alloys.

1. Two bells next to each other must be of different alloys. The wheel is round, so the last bell is next to the first.
2. Every one of the `k` alloys must be used on at least one bell.

Two wheels count as the **same** if one can be turned on its axle so that it matches the other alloy for alloy. A wheel is never flipped over, so mirror images are different unless a turn also matches them.

Write the function `countWheels(n, k)` (in Python and C: `count_wheels`) that returns this number.

A bell caster builds **chime wheels**: `n` small bells fixed at equal gaps on a round wheel. Each bell is cast from one of `k` alloys. The master has two rules:

1. Two bells next to each other on the wheel must be of different alloys. The wheel is round, so the last bell is next to the first.
2. Every one of the `k` alloys must be used on at least one bell.

A wheel can be turned on its axle. Two wheels count as the **same** if one of them can be turned so that it matches the other alloy for alloy. A wheel is never flipped over, so mirror images are different unless a turn also matches them.

**Count the different wheels, modulo 1000000007.**

Write the function `countWheels(n, k)` (in Python and C: `count_wheels`) that returns this number.

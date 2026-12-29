There are `n` packets and `m` nutrients, numbered `0` to `m - 1`; bit `j` of `a[i]` is `1` when packet `i` has nutrient `j`. A **plan** is a list of packets in which each next one has **all nutrients of the one before it, and at least one more**.

**Find the largest number of packets in a plan, and how many plans have that many packets, modulo 1000000007.**

Different packets may have the same nutrients. Two plans differ if they use a different packet at some step, even one with the same nutrients.

Write the function `longestPlan(m, a)` (in Python and C: `longest_plan`) that returns the length and the number of plans.

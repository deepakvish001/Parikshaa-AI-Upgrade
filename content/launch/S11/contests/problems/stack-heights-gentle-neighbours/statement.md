Each of `n` places gets a stack of one of the `k` heights `0, 1, ..., k − 1`. Height `x` at place `i` costs `cost[i][x]` rupees; a taller stack may be cheaper or dearer.

Some pairs of places are neighbours, given as `a b w d`:

- the two heights may differ by **at most `d`**;
- each step of difference costs `w` rupees, so the pair costs `w · |height[a] − height[b]|`.

**Choose all heights so that every pair obeys its limit and the total of building costs and ramp costs is as small as possible.** Print that total.

Write the function `cheapestHeights(n, k, cost, pairs)` (in Python and C: `cheapest_heights`) that returns it.

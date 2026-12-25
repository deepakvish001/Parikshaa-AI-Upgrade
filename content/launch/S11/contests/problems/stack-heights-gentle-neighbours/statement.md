A kiln yard has `n` places for brick stacks. At every place a stack must be built to one of the `k` heights `0, 1, ..., k − 1`. Building place `i` to height `x` costs `cost[i][x]` rupees. The costs have no pattern: a taller stack may be cheaper or dearer.

Some pairs of places are neighbours. A pair is given as `a b w d`:

- the two heights may differ by **at most `d`**, or the taller stack may topple onto the other;
- for every step of difference in height, a brick ramp costs `w` rupees. So the pair costs `w · |height[a] − height[b]|`.

**Choose all heights so that every pair obeys its limit and the total of building costs and ramp costs is as small as possible.** Print that total.

Write the function `cheapestHeights(n, k, cost, pairs)` (in Python and C: `cheapest_heights`) that returns it.

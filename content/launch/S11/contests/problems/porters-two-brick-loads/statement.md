`n` bricks (`n` is even) must be split among `n / 2` porters, two bricks each. A porter's **load** is the total weight of the two bricks. The heaviest load must be as small as possible.

**Count the ways to split the bricks into pairs so that the heaviest load is the smallest possible.** The bricks are numbered, so two bricks of equal weight are different. Porters have no names: two ways differ only if some two bricks are together in one and apart in the other. Print the count modulo `998244353`.

Write the function `countSplits(n, weight)` (in Python and C: `count_splits`).

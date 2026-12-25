A brick kiln has `n` bricks to be moved, and `n` is even. There are `n / 2` porters, and each porter carries exactly two bricks. The **load** of a porter is the total weight of his two bricks.

The owner first wants the heaviest load to be as small as possible. After that, he wants to know how much freedom he still has.

**Count the ways to split the bricks into pairs so that the heaviest load is the smallest possible.** The bricks are numbered, so two bricks of equal weight are still different bricks. The porters have no names: two ways are different only if some two bricks are together in one and apart in the other. Print the count modulo `998244353`.

Write the function `countSplits(n, weight)` (in Python and C: `count_splits`).

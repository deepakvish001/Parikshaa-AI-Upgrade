Two caravans want to share a camp for one night. The first has `a` camels, the second has `b` camels.

The guides first look for the largest number `g` such that both caravans can be split into groups of exactly `g` camels with nobody left over. Then all camels of both caravans stand in groups of `g`. The camp has exactly `g` fires, and **every fire must get the same number of whole groups**. If that works, the pair `(a, b)` is a good pair.

The first caravan can have any size from `1` to `A` and the second any size from `1` to `B`. **Count the good pairs `(a, b)`.** The pair is ordered: `(2, 6)` and `(6, 2)` are two pairs.

For example, with `a = 6` and `b = 10` we get `g = 2`. There are 3 + 5 = 8 groups for 2 fires, so 4 groups at each fire, and the pair is good.

Write the function `countCamps(A, B)` (in Python and C: `count_camps`) that returns the number of good pairs.

A catering truck carries `n` meal boxes in one row. Box `i` holds dish number `d_i`. A crew is served one **block**: some boxes that stand next to each other, at least one.

The crew shares dishes in pairs. If a dish appears an **odd** number of times in the block, one box of that dish is left **lone**. So the lone count of a block is the number of different dishes that appear an odd number of times in it.

**Find the sum of the lone counts over all `n(n+1)/2` blocks.** Blocks at different places count separately, even if they look the same.

Write the function `loneTotal(dish)` (in Python and C: `lone_total`).

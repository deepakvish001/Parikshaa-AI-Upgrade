Add up, over all blocks of neighbouring boxes, how many dishes appear an odd number of times.

- There are `n` boxes in a row. Box `i` holds dish number `d_i`.
- A **block** is one or more neighbouring boxes.
- The **lone count** of a block is the number of different dishes that appear an **odd** number of times in it.

**Find the sum of lone counts over all `n(n+1)/2` blocks.** Blocks at different places count separately, even if they look the same.

Write the function `loneTotal(dish)` (in Python and C: `lone_total`).

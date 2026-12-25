`n` cards lie in a row, and card `i` shows the number `c[i]`. You pick a block of cards that are next to each other. The score of a block is the number of **pairs** of cards in it that show the same number. A number that appears `t` times gives `t · (t - 1) / 2` pairs.

A block is **good** when its score is **at least `lo` and at most `hi`**.

**Count the good blocks.** Two blocks are different when they start or end at a different card.

Write the function `countBalancedBlocks(lo, hi, c)` (in Python and C: `count_balanced_blocks`) that returns the count.

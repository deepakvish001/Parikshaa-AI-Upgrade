**Count the good blocks.** Write the function `countBalancedBlocks(lo, hi, c)` (in Python and C: `count_balanced_blocks`) that returns the count.

`n` cards lie in a row, and card `i` shows `c[i]`. A block is some cards next to each other. Its score is the number of **pairs** of cards in it with the same number: a number that appears `t` times gives `t · (t - 1) / 2` pairs. A block is **good** when its score is **at least `lo` and at most `hi`**. Two blocks are different when they start or end at a different card.

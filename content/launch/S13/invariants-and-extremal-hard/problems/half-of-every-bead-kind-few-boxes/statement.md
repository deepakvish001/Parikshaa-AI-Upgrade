**Choose at most `⌊(n + d) / 2⌋` boxes that together hold at least half of all beads of every kind.** There are `n` boxes and `d` kinds. Box `i` holds `b_{i,j}` beads of kind `j`.

- For each kind `j`, the chosen boxes must hold at least half of all beads of kind `j` in the `n` boxes. With 7 beads of a kind you need at least 4. That is because 3 is less than half.
- A box is taken whole or left.
- `⌊(n + d) / 2⌋` is `(n + d) / 2` rounded down. This many is always enough.

Any such choice is right; it need not be the smallest.

Write `pickBoxes(boxes, d)` (in Python and C: `pick_boxes`) that returns the numbers of the chosen boxes.

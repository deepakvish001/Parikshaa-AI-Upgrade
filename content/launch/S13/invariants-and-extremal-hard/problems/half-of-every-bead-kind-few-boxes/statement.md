A toy maker in Firozabad has `n` closed boxes of beads. There are `d` kinds of beads. Box `i` holds `b_{i,j}` beads of kind `j`.

He goes to a fair and wants to bring at least half of all his beads **of every kind**: for each kind `j`, the chosen boxes together must hold at least half of all beads of kind `j` in the `n` boxes. (With 7 beads of a kind he needs at least 4 of them, because 3 is less than half.) Boxes stay closed: he takes a whole box or leaves it.

His van has room for at most `⌊(n + d) / 2⌋` boxes, that is, `(n + d) / 2` rounded down. This is always enough, whatever is in the boxes.

**Find any such choice of boxes.** It does not have to be the smallest one.

Write the function `pickBoxes(boxes, d)` (in Python and C: `pick_boxes`) that returns the numbers of the chosen boxes.

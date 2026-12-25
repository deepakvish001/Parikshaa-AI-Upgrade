Two sisters each made a bead hanging. A hanging is a tree: one bead at the top, and under every bead at most two beads, a left one and a right one. Every bead has a colour number, and **many beads may have the same colour**.

The elder sister wants her hanging to look exactly like the younger one's. One **swap** picks a bead and exchanges its left and right strings, with everything on them. The exchange also works when one side is empty.

**Find the smallest number of swaps that makes the first hanging the same as the second**, with the same shape and the same colour in every place. Print `-1` if it cannot be done.

Write the function `fewestSwaps(first, second)` (in Python and C: `fewest_swaps`) that returns this number. `first` and `second` are the top beads; both trees are already built for you from the input.

Find the smallest number of swaps that turns the first bead tree into the second.

- Each hanging is a binary tree: every bead has at most a left and a right bead below it.
- Every bead has a colour number, and **many beads may have the same colour**.
- One **swap** picks a bead and exchanges its left and right strings, with everything on them. It also works when one side is empty.
- "The same" means the same shape and the same colour in every place.

**Return the smallest number of swaps. Print `-1` if it cannot be done.**

Write the function `fewestSwaps(first, second)` (in Python and C: `fewest_swaps`) that returns this number. `first` and `second` are the top beads; both trees are already built for you from the input.

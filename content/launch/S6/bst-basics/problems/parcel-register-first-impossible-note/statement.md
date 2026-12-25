A railway parcel office keeps parcel numbers in a search tree: below every number, smaller ones are on the left and larger ones on the right, all different. To find parcel `t`, a clerk starts at the top, reads a number, goes to the smaller or larger side towards `t`, reads again, and **stops as soon as he reads `t`**.

A trainee hands you a note of `m` numbers that he says were read, in order, in one such search. You do not see the tree, and the search may have stopped early without finding `t`.

**Find the position of the first number on the note that no search tree could produce after the numbers before it.** If the whole note is possible, the answer is `0`.

Write the function `firstBad(m, seen, t)` (in Python and C: `first_bad`) that returns this position.

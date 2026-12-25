A sweet shop has `n` boxes in one row for Holi. Box `i` has a flavour code `a_i`.

A **hamper** is a block of boxes that stand next to each other. Two boxes **clash** if the XOR of their flavour codes is at least `k`. The shop calls a hamper **lively** if it holds at least one pair of two different boxes that clash. The two boxes need not be next to each other inside the hamper.

**Count the lively hampers.** Two hampers are different if they start or end at different boxes.

Write the function `livelyHampers(n, k, a)` (in Python and C: `lively_hampers`) that returns the count.

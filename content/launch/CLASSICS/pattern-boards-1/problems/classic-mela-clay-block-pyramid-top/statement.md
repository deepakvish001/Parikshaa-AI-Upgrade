**Say whether a pyramid can be built all the way up from the bottom row to a top row of one block.** Print `YES` or `NO`.

Each block has a colour, a capital letter. Every higher row is **one block shorter** than the row below, and each block in it rests on two neighbouring blocks. A rule `xyz` means: on a left block of colour `x` and a right block of colour `y`, a block of colour `z` may be placed. A pair of colours may have several rules, or none. There are unlimited blocks of every colour.

Write the function `canTop(bottom, rules)` (in Python and C: `can_top`) that returns `true` or `false`.

At the mela, Gudiya stacks painted clay blocks into a pyramid. Each block has a colour, written as a capital letter. The bottom row is already placed. Every higher row is **one block shorter** than the row below, and each block in it rests on two neighbouring blocks.

The stall owner gives a list of rules. A rule `xyz` means: on a left block of colour `x` and a right block of colour `y`, a block of colour `z` may be placed. A pair of colours may have several rules, or none. There are unlimited blocks of every colour.

**Say whether the pyramid can be built all the way up to a top row of one block.** Print `YES` or `NO`.

Write the function `canTop(bottom, rules)` (in Python and C: `can_top`) that returns `true` or `false`.

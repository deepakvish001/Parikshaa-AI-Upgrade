A school in Nashik holds a chess camp for `n` children, and `n` is even. There are `n - 1` rounds. In every round each child plays exactly one game, and by the end every two children have played each other exactly once.

In a game one child has the white pieces and the other has the black pieces. When a child has the same colour in two rounds in a row, that is one **colour repeat**. A child with white, white, white has 2 colour repeats.

The first round, with its colours, is already on the notice board and cannot change.

**Plan all the rounds so that the total number of colour repeats, over all children, is as small as possible.** If several plans are best, print any one of them.

Write the function `planCamp(n, first)` (in Python and C: `plan_camp`) that returns the rounds.

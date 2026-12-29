**Plan all the rounds so that the total number of colour repeats, over all children, is as small as possible.** If several plans are best, print any one of them.

- There are `n` children, `n` is even, and there are `n - 1` rounds.
- In every round each child plays exactly one game, and by the end every two children have played each other exactly once.
- In a game one child has white and the other black.
- The same colour in two rounds in a row is one **colour repeat**. A child with white, white, white has 2 colour repeats.
- The first round, with its colours, is already fixed and cannot change.

Write the function `planCamp(n, first)` (in Python and C: `plan_camp`) that returns the rounds.

**Choose `n` bead weights, in order, so that no two different pieces have the same weight.** If there are several answers, print any one of them.

- The beads are on a string in a row.
- A **piece** is one or more beads that are next to each other. Its weight is the sum of the weights of its beads.
- There are `n * (n + 1) / 2` different pieces, by their first and last bead.
- Each weight is a whole number from `b` to `b + 2 * n + 70` grams, both included.
- The limits below make sure that an answer always exists.

Write the function `stringBeads(n, b)` (in Python and C: `string_beads`) that returns the weights.

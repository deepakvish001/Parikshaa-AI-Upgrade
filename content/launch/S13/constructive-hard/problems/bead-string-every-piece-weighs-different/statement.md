Basavaraj, a toy maker in Channapatna, puts `n` wooden beads on a string in a row. The string will be cut somewhere, and he wants to know from the weight alone which piece he holds.

A **piece** is one or more beads that are next to each other on the string. Its weight is the sum of the weights of its beads. There are `n * (n + 1) / 2` different pieces, by their first and last bead.

His machine makes beads of any whole weight from `b` to `b + 2 * n + 70` grams, both included.

**Choose the `n` weights, in order, so that no two different pieces have the same weight.** The limits below make sure that this is always possible. If there are several answers, print any one of them.

Write the function `stringBeads(n, b)` (in Python and C: `string_beads`) that returns the weights.

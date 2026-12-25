After the show, the stage crew cleans a big theatre. It has `n` doors and `m` aisles. Each aisle goes from one door to another and may be walked **only in that direction**. Aisles are numbered `1` to `m`.

A sweeper works in **rounds**. A round starts at any door, follows aisles one after another in their direction, and stops at any door. Every aisle must be swept **exactly once** over all rounds. A round may pass the same door many times.

**Use as few rounds as possible, and print the rounds.** Every round must have at least one aisle.

Some parts of the theatre may not be joined to each other. A sweeper cannot jump from one part to another inside a round. Doors with no aisle need nothing.

If several answers use the fewest rounds, print any one of them.

Write the function `sweepRounds(n, aisles)` (in Python and C: `sweep_rounds`) that returns the rounds, each as a list of aisle numbers in walking order.

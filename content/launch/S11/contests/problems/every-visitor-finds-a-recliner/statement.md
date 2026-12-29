**Count the ways `n` visitors can pick their marks so that every visitor gets a recliner.** Print the count modulo `1000000007`.

- An aisle has marks `1, 2, 3, ...`, with `n` recliners at the marks `p[1] < p[2] < ... < p[n]`.
- Exactly `n` visitors come, one after another. Each first picks a mark from `1` to `p[n]`; several may pick the same mark.
- The visitor goes to that mark, walks **towards larger marks**, and sits in the first free recliner (the one at the picked mark counts).
- A visitor who finds none leaves.
- Visitors are different people, so picking (1, 2) and (2, 1) are different ways.

Write the function `countChoices(p)` (in Python and C: `count_choices`) that returns it.

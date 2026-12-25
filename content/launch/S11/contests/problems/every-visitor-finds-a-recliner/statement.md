A planetarium has one long aisle with marks `1, 2, 3, ...`. There are `n` recliners, at the marks `p[1] < p[2] < ... < p[n]`.

Exactly `n` visitors come, one after another. Each visitor first picks a mark from `1` to `p[n]`; several visitors may pick the same mark. The visitor goes to that mark, walks **towards larger marks**, and sits in the first free recliner found (the one at the picked mark counts). A visitor who finds none leaves the show.

**Count the ways the `n` visitors can pick their marks so that every visitor gets a recliner.** Visitors are different people, so picking (1, 2) and (2, 1) are different ways. Print the count modulo `1000000007`.

Write the function `countChoices(p)` (in Python and C: `count_choices`) that returns it.

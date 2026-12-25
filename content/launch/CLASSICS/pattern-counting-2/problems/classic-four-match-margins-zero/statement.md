A cricket club played four rounds in a season, with `n` matches in each round. For every match the scorer noted the **run margin**: positive when the club was ahead, negative when it was behind.

A fan picks one match from each of the four rounds. The pick is **balanced** if the four margins add up to exactly `0`.

**Count the balanced picks.** Matches are different picks even when their margins are equal.

Write the function `countChoices(n, a, b, c, d)` (in Python and C: `count_choices`), where `a`, `b`, `c` and `d` are the margins of the four rounds.

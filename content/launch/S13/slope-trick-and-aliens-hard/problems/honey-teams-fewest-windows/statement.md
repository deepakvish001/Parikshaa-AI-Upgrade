Sundarban Honey Farm has `n` hives in a row. Hive `i` holds `kilos[i]` kg of honey. An order for `need` kg has come in.

A harvest team always works on exactly `width` hives that stand next to each other, and it takes all their honey. No hive may be given to two teams. The groups of different teams may touch each other, and hives may be left out.

**Find the smallest number of teams that can bring at least `need` kg together.** If no number of teams can do it, the answer is `-1`.

Write the function `fewestTeams(n, width, need, kilos)` (in Python and C: `fewest_teams`) that returns this number.

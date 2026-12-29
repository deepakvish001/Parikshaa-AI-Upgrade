**Find the fewest boardings to go from island `1` to island `n`.** If it cannot be done, the answer is `-1`.

- There are `n` islands and `L` boat lines. A line is a list of different islands **in sailing order**.
- You may board at any island of a list and get off at **any later** island of the same list. A boat never sails back.
- Boats run all day, so you never miss one.
- Each time you board counts as **one boarding**, however far you ride.

Write `fewestBoats(n, lines)` (in Python and C: `fewest_boats`). Each entry of `lines` is one boat line: its islands in sailing order. The C starter gives all lines in one array `list`, where line `i` begins at `first[i]` and ends before `first[i + 1]`.

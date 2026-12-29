Find the walk in a one-way graph that sees one colour the most times. There are `n` stalls, numbered `1` to `n`. Stall `i` has a lantern with the colour `s[i]`, a lowercase letter. There are `m` one-way lanes between stalls.

A **walk** starts at any stall, follows lanes in their direction, and may stop at any stall. Its score is the number of lanterns of the colour it saw most often. A lantern is counted every time its stall is visited.

**Find the largest score of any walk.** If the lanes contain a loop anywhere, a walk could go round it forever: print `-1` instead.

Write the function `mostSameColour(n, s, lanes)` (in Python and C: `most_same_colour`).

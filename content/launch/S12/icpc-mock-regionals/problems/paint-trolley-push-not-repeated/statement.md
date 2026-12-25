In a cycle factory's paint shop, `n` booths stand in a line, numbered `1` to `n`. Booth `i` has `a[i]` bonus points (a negative number is a penalty). A trolley starts at booth `1`.

Meera and Farhan take turns, and Meera goes first. In one turn a painter pushes the trolley **forward** by `d` booths, where `1 ≤ d ≤ k` and the trolley stays on the line. That painter gets the points of the booth where it stops. One rule: **`d` must not be equal to the length of the push made just before** by the other painter. The first push has no such rule.

A painter who has a legal push must make one. The game ends when the painter to move has no legal push. The points of booth `1` go to nobody.

Each painter wants their own total **minus** the other's total to be as large as possible. **With best play by both, find Meera's total minus Farhan's total.**

Write the function `bestLead(n, k, a)` (in Python and C: `best_lead`).

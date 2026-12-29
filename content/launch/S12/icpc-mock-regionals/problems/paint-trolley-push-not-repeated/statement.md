**With best play by both, find Meera's total minus Farhan's total.**

- `n` booths stand in a line, numbered `1` to `n`. Booth `i` has `a[i]` bonus points (a negative number is a penalty). A trolley starts at booth `1`.
- Meera and Farhan take turns, and Meera goes first.
- In one turn a player pushes the trolley **forward** by `d` booths, where `1 ≤ d ≤ k` and the trolley stays on the line.
- That player gets the points of the booth where it stops.
- **`d` must not be equal to the length of the push made just before** by the other player. The first push has no such rule.
- A player who has a legal push must make one. The game ends when the player to move has no legal push.
- The points of booth `1` go to nobody.
- Each player wants their own total **minus** the other's total to be as large as possible.

Write the function `bestLead(n, k, a)` (in Python and C: `best_lead`).

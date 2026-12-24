## Problem

**Keep track of the lines each team holds while flags are placed, replaced and lifted.**

```text
Input     Output
2 5       0
P 1 1 1   1
P 1 2 1   3
P 2 2 1   0
P 1 2 2   1
L 1 1
```

The third flag of team 1 gives it three held lines. When team 2 takes (1, 2), only the diagonal without that square stays.

## Understand The Problem

- A held line needs all `n` squares from one team.
- A square is on its row, its column and maybe one or two diagonals.
- Placing over a flag removes the old one first.

> **Note:** With `n = 1` the single square lies on four lines at once, and with an odd `n` the centre square is on four lines too.

## Coming Up With The Solution

### Example 1: one row of a 3 ground

Team 1 places on the three squares of row 2. The row count goes 1, 2, 3, so the team now holds 1 line. Team 2 takes the last square: the count of team 1 drops to 2, its held lines to 0, and team 2 has count 1 there.

**Why this example?** It shows the moment a count reaches `n` and the moment it leaves `n`.

### Brute force

Store the flags only and read all 2n + 2 lines after every operation. That is millions of squares each time on a ground of side 2000.

### Optimal

Keep `count[team][line]` and `full[team]`. A square changes at most four counts. Before a count changes, check whether it was `n`; after it, whether it is `n`, and correct `full`. A lift returns how much `full` dropped.

## Writing The Solution

Make one `FlagGround`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:sports-day-flag-ground-lines-run]]

The time complexity is O(1) for each operation and the extra space is O(n²).

Common mistake: forgetting to remove the old team's flag from its counts, or counting a team's own flag twice.

**Do not recount a board; keep the counts and change only what one move touches.**

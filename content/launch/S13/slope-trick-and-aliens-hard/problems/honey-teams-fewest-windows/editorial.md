## Problem

**Find the fewest groups of `width` neighbouring hives that hold at least `need` kg together.**

```text
Input           Output
7 2 27          2
1 9 9 1 5 5 1
```

The best single group is 9 + 9 = 18, less than 27. Adding 5 + 5 gives 28, so 2 teams are enough.

## Understand The Problem

- `f(k)` is the most honey of exactly `k` teams.
- `f` never falls when `k` grows, so we want the first `k` with `f(k) ≥ need`.
- If even the largest `f(k)` is below `need`, print `-1`.

> **Note:** Equal width matters. With groups of free widths the gains could rise again.

## Coming Up With The Solution

### Example 1: four hives in a tie

Hives 3, 3, 3, 3 with width 1 and need 8. With fee 4 nobody works. With fee 3 every count from 0 to 4 has score 0. On this line `f(k) = 0 + 3k`, so 8 kg need `ceil(8 / 3) = 3` teams.

**Why this example?** One fee covers all counts at once. Reading the count from the plan gives 4 or 0, both wrong.

### Brute force

One row of best values for each number of teams. With 100000 hives and width 1 this is 10 billion steps.

### Optimal

Take plans with `k` and `k + 2` teams. Groups of equal width can be cut at a place where both plans can swap their tails, which gives two plans with `k + 1` teams. So the gains never increase. Now charge a fee per team and solve one simple DP. Binary search the largest fee whose plan, with the most teams on a tie, brings `need`. All counts tied at that fee lie on one line, so a division gives the answer.

## Writing The Solution

Read the input, call `fewestTeams`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:honey-teams-fewest-windows-run]]

The time complexity is O(n log(width · max kilos)) and the extra space is O(n).

Common mistake: printing the number of teams the DP happened to use. On a tie it is only one end of the line.

**A fee finds the right line; the point on the line you compute yourself.**

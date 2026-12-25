## Problem

**Find the team with the most points, breaking ties by wins and then by the smaller number.**

```text
Input   Output
4       2 6
.WDL
L.WW
DL.W
WLL.
```

Team 2 has one loss and two wins, which is 6 points. No other team has more than 4.

## Understand The Problem

- Row `i` holds all results of team `i`.
- Each match appears twice, once from each side.
- Points are `3 · wins + draws`.

> **Note:** The order of the rules is a comparison of pairs: first points, then wins.

## Coming Up With The Solution

### Example 1: three teams

Rows are `.WD`, `L.D` and `DD.`. Team 1 has 1 win and 1 draw, so 4 points. Team 2 has 1 draw, so 1 point. Team 3 has 2 draws, so 2 points. Team 1 is champion with 4.

**Why this example?** It shows the point rule on a table small enough to check both sides of every match.

### Brute force

Build each record from its column and sort all teams by the three rules. The table itself already needs n² reads, so this is also fine in time, only longer to write.

### Optimal

Go through the rows in order. Count `W` and `D`, then `points = 3 · wins + draws`. Compare the pair `(points, wins)` with the best pair so far. Replace only when it is strictly larger, so the smaller number stays on a full tie.

## Writing The Solution

Read the input, call `champion`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:league-champion-points-then-wi-run]]

The time complexity is O(n^2) and the extra space is O(n^2).

Common mistake: comparing points only. Two teams can have equal points with different numbers of wins.

**Turn the tie rules into one ordered pair and keep the first largest.**

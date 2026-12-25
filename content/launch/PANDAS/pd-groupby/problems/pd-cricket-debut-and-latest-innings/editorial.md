## Problem

**For every player, what were the runs in their earliest row and in their latest row?**

```text
Input                   Output
1                       Meena 7 7
4                       Ravi 15 40
Ravi 05-03-2025 12 40
Meena 01-04-2025 20 7
Ravi 20-01-2025 3 15
Ravi 11-02-2025 8 90
```

Sorted by date, Ravi's rows are 20 January, 11 February and 5 March, so the first is 15 and the last is 40. Meena's one row gives 7 twice.

## Understand The Problem

- The order of the input says nothing about time.
- Two rows on one date are ordered by `match_no`.
- A missing `runs` is a real answer: the player did not bat in that row.

> **Note:** the text `02-05-2025` sorts before `28-04-2025`, although 28 April is earlier.

## Coming Up With The Solution

### Example 1: a double header

Sonu played match 41 and match 40 on the same day, scoring 3 and nothing (`NA`). Sorted by date and `match_no`, match 40 comes first. So `first` is `NA` and `last` is 3. Using `first()` would skip the `NA` and wrongly say 3.

**Why this example?** it needs both the tie rule and the rule about missing values.

### Brute force

For each player, scan all rows and remember the smallest and largest pair of date and match number. It is correct, but with many players it reads the whole table again and again.

### Optimal

Build a real date with `to_datetime` and a fixed format. Sort once by date and `match_no`. In the sorted table, the first row of each player group is the earliest and the last row is the latest, so `head(1)` and `tail(1)` pick them as whole rows. Put the two `runs` columns side by side, aligned on the player name, and sort by name. The cost is the sort.

## Writing The Solution

Read the input, call `first_and_last`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: calling `first()` and `last()` on the group: they give the first and last value that is present, which may come from a different row.

**Sort first, and take rows, not values, when a missing value must stay missing.**

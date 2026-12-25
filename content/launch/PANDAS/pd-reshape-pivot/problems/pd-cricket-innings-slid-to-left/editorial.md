## Problem

**How do you rewrite a match by match scorebook as an innings by innings table?**

```text
Input                           Output
1                               2 2
2 2                             asha 30/20 -
runs_1 balls_1 runs_2 balls_2   dev 10/8 4/6
dev 10 8 4 6
asha - - 30 20
```

Asha did not bat in match 1, so her score from match 2 is innings 1.

## Understand The Problem

- A column name carries two facts: what is measured and the match number.
- Innings numbers count only the matches in which the player batted.

> **Note:** a player with no innings must stay in the table, and `0/0` is a real innings.

## Coming Up With The Solution

### Example 1: a missed middle match

A player has matches 3, 8 and 12 and missed match 8. The long table has three rows. Dropping the blank one leaves 3 and 12. Numbering them per player gives 1 and 2, and pivoting on that number puts match 12 in column 2, right after match 3.

**Why this example?** the old match number and the new innings number differ, which is the whole point.

### Brute force

For each player, visit the match numbers in order and append the filled scores to a list, then pad all lists to the same length. It is clear and it is what the pandas steps do at once for every player.

### Optimal

`wide_to_long` splits `runs_7` into the column `runs` and the match `7`, giving one row per player and match. Drop the blank rows, sort by player and match as numbers, and use `groupby("player").cumcount() + 1` as the innings number. Join runs and balls into text and `pivot` with the innings as columns. A final `reindex` with all sorted names brings back players with no row.

## Writing The Solution

Read the input, call `by_innings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(p m log(p m)) and the extra space is O(p m).

Common mistake: sorting match numbers as text, so that 10 comes before 2.

**To move values between columns, go long, renumber and go wide again.**

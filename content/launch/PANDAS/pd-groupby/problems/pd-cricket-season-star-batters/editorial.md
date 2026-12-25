## Problem

**In every squad that scored enough, who are the k best batters and what part of the squad's runs did each make?**

```text
Input                 Output
1                     2024 Lions Ravi 90 100.00
6 80 2                2025 Lions Ravi 70 46.67
2025 Lions Ravi 30    2025 Lions Amit 50 33.33
2025 Lions Amit 50
2025 Lions Ravi 40
2025 Lions Sonu 30
2025 Kites Meena 60
2024 Lions Ravi 90
```

Lions 2025 score 150, so Ravi's 70 is 46.67 percent and Amit's 50 is 33.33 percent. Kites fall short of 80. Lions 2024 count on their own.

## Understand The Problem

- The group is season and team together.
- A player's runs are a sum of many rows.
- The share is of the whole squad, not of the chosen k.

> **Note:** there are two levels of grouping: players inside squads.

## Coming Up With The Solution

### Example 1: one squad, k of 1

A squad has innings A 30, B 50, A 40. Player sums are A 70 and B 50, squad total 120, which passes `T = 100`. With `k = 1` only A is chosen, although B has the biggest single innings, and the share of A is 70 of 120, that is 58.33.

**Why this example?** ranking rows would pick B, and dividing by the chosen runs would give 100.

### Brute force

For each squad, scan the whole table, collect the sum of every player, sort and cut. It is correct but reads all rows once per squad.

### Optimal

Group by the three keys and sum: one row per player per squad. `transform("sum")` over season and team writes the squad total beside each of them, so filtering squads is an ordinary row filter. Sort by season, team, runs downward and name upward. `head(k)` on the squad groups keeps the first k of each, and the share divides by the total written earlier.

## Writing The Solution

Read the input, call `star_batters`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: computing the total after `head(k)`, ranking innings instead of players, or letting `rank` keep extra tied players.

**Compute everything that needs the whole group before you cut the group.**

## Problem

**For every team, guests included, how many were picked, how many batted and how many runs did they make?**

```text
Input            Output
1                NOTEAM 2 2 55
5 2              Lions 2 2 30
Lions Ravi 30
Kites Meena NA
- Sonu 45
Lions Amit 0
- Pooja 10
```

The guests Sonu and Pooja make 55 and come first. Lions have 30 from two innings, one a 0. Kites are left out with no innings.

## Understand The Problem

- A missing `team` is still a group of players.
- A missing `runs` counts as picked, not as batted.
- The filter looks at `batted`, after the numbers are computed.

> **Note:** `0` and `NA` are very different: only `0` is an innings.

## Coming Up With The Solution

### Example 1: one guest and one team

Take Aces with scores `0` and `NA`, and one guest with 7, and `m = 1`. Aces: picked 2, batted 1, total 0. NOTEAM: picked 1, batted 1, total 7. Both pass the filter, and NOTEAM comes first with the larger total.

**Why this example?** it has a missing team, a missing score and a zero at once.

### Brute force

Collect the team names, and for each one walk over every row and add up the three numbers. It is right but reads the table once for every team.

### Optimal

Group with `dropna=False` so that the guests stay. Use named aggregation: `size` for picked, `count` for batted and `sum` for total; `sum` skips missing values and gives 0 for a group with none. Then fill the missing team name with `NOTEAM`, keep the rows with enough innings, and sort on two columns with their own directions. The name must be filled before sorting, so that ties order it correctly.

## Writing The Solution

Read the input, call `team_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + g log g) and the extra space is O(n).

Common mistake: using the default `groupby`, which silently drops every guest, or using `size` where the number of innings is wanted.

**Ask two questions of every groupby: are the keys ever missing, and am I counting rows or values?**

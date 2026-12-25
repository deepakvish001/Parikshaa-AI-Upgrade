## Problem

**Which bowlers give fewer runs per ball than their own team does, and who are the best k of them in each team?**

```text
Input                Output
1                    Lions Ravi 2 18 16 5.33
4 12 2
1 Lions Ravi 12 10
1 Lions Amit 6 14
2 Lions Ravi 6 6
2 Lions Sonu 6 12
```

Lions give 42 runs in 30 balls. Ravi gives 16 in 18, clearly less, and has enough balls. The other two have only 6 balls.

## Understand The Problem

- A bowler is a team and a name together.
- Economy is a ratio of sums, never a mean of ratios.
- The team figure includes every spell, also of bowlers who will not qualify.

> **Note:** `matches` counts different matches, not rows.

## Coming Up With The Solution

### Example 1: a costly part-time bowler

A bowls 14 runs in 12 balls, B 16 in 12, and C 6 in 1 ball, with `B = 12`. The team gives 36 in 25 balls, 8.64. A has 7.00 and B 8.00, so both qualify. Without C the team would be 7.50 and B would wrongly be out.

**Why this example?** it shows that the baseline must be computed before the filter.

### Brute force

For each bowler of each team, scan all spells to get the bowler's totals and the team's totals. Correct, but the table is read once for every bowler.

### Optimal

One named aggregation per team and bowler gives `nunique` of matches and the sums. `transform("sum")` over the team puts the team totals on each row. Cross-multiplying compares two ratios in whole numbers. Then filter by both rules, compute the economy, sort by team, economy and name, and take `head(k)` of every team.

## Writing The Solution

Read the input, call `tight_bowlers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: averaging the spell economies, or dropping the small bowlers before computing the team economy.

**Build the baseline from everything, filter afterwards.**

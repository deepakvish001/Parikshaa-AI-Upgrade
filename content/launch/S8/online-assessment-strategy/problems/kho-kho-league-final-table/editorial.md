## Problem

**Read all matches and print the league table with three ordering rules.**

```text
Input                Output
2                    tigers 3 10
tigers 30 bulls 20   hawks 3 3
hawks 25 bulls 22    bulls 0 -13
```

Tigers beat bulls and hawks beat bulls, so both have 3 points. Tigers have a difference of 10 and hawks of 3, so tigers come first.

## Understand The Problem

- Every match changes two teams, not one.
- The difference can be negative.
- A team appears only if it played.

> **Note:** In an online test this kind of question is free marks. Read the tie rules twice before you code.

## Coming Up With The Solution

### Example 1: three teams and one draw

Take `ab 7 cd 7`, then `ef 9 ab 2`. After the draw, `ab` and `cd` have 1 point each. Then `ef` has 3 points and `+7`, while `ab` drops to difference `-7`. The table is `ef`, `cd`, `ab`.

**Why this example?** It has a draw, a win and two teams with equal points, so all the rules are used.

### Brute force

For each team, read every match again and add its numbers. Then pick the best remaining team again and again. With 1000 teams and 50000 matches this is 50000000 checks, too slow in Python.

### Optimal

Use a map from name to its two totals. For each match, update both names. At the end, put the names in a list and sort once with a comparison that checks league points, then difference, then name. One sort of 1000 rows costs very little.

## Writing The Solution

Read the input, call `finalTable`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kho-kho-league-final-table-run]]

The time complexity is O(n + t log t) and the extra space is O(t).

Common mistake: sorting everything by the wrong direction. Points and difference go from high to low, but names go from low to high.

**Collect first, sort once, and write the tie rules inside one comparison.**

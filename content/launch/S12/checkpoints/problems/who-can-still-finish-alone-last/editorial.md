## Problem

**Count the candidates who can still finish strictly below everyone else after the remaining `u` slips.**

```text
Input     Output
4 5       2
7 3 4 9
```

With votes 3, 4, 7, 9 and 5 slips, the 3 needs nothing and the 4 needs 2 slips on the 3. The 7 would need 5 slips on the 3 and 4 on the 4, which is too many.

## Understand The Problem

- Each candidate is tested alone, so different candidates may use different ways of filling the slips.
- The candidate being tested should get no slip, because a vote for them never helps.
- Slips that are left over can go to anyone else.

> **Note:** A shared last place does not count, so the others must reach one vote more, not the same number.

## Coming Up With The Solution

### Example 1: a tie in the middle

Take votes 2, 5, 5 and 4 slips. The candidate with 2 needs nothing. For a candidate with 5, the 2 must reach 6, which takes 4 slips, and the other 5 needs 1 more. That is 5 slips, more than 4. So only one candidate qualifies.

**Why this example?** It shows that candidates with the same votes still cost one slip each.

### Brute force

For each candidate add up what every other one needs. That is correct but takes about 10^10 steps for 10^5 candidates.

### Optimal

Only candidates with at most `x` votes need slips, where `x` is the tested total. After sorting they form a prefix. If it has `k` members with sum `s`, raising all of them to `x + 1` costs `k * (x + 1) - s`. The tested candidate is inside this prefix and costs 1 in that formula, so subtract 1. Compare with `u`.

## Writing The Solution

Read the input, call `possibleLast`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:who-can-still-finish-alone-las-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: taking only the candidates before this one in sorted order, which forgets the equal ones that come after it.

**To make one person strictly last, give them nothing and lift everyone else who is not already above them.**

## Problem

**Choose groups and days for the visits so that payments plus grants are as large as possible.**

```text
Input     Output
4 4       36
5 2 7 1
1 10
1 6
3 8
2 4
```

The best groups are 10, 8 and 4, the best days are 1, 2 and 3 with 5, 2 and 7. Together 22 + 14 = 36.

## Understand The Problem

- A day without a visit pays no grant.
- Group `i` can use any day up to `d_i`, never a later one.
- All amounts are 0 or more, so an extra visit never hurts.

> **Note:** The payment depends only on the group and the grant only on the day. This split is the whole key.

## Coming Up With The Solution

### Example 1: the dearest group is not the one for the best day

Take 2 days with grants 100 and 1, and the groups (2, 10) and (1, 9). The dearest group would like day 1 for its grant, but then the other group cannot come: 110. Groups alone: both can come, 19. Days alone: both can be used, 101. The answer is 120, with the first group on day 2.

**Why this example?** Choosing by the sum of payment and grant fails; choosing the sides alone works.

### Brute force

Try all pairs of groups and days day by day, with the set of groups already used. That is about 2^n sets.

### Optimal

Take a schedule with the best groups and a schedule with the best days. Draw both as edges between groups and days. Every part is a path or a cycle, and on each one of the two schedules covers all chosen ends. So one schedule reaches both sets. For the groups, go through the days upwards and drop the cheapest payment when more than `t` groups are due by day `t`. For the days, go from the last day down and drop the smallest grant when there are more kept days than groups that can still come.

## Writing The Solution

Read the input, call `bestSeason`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:apple-orchard-visit-day-bonus-run]]

The time complexity is O((n + m) log(n + m)) and the extra space is O(n + m).

Common mistake: adding the largest grants without checking that some group can still come so late.

**When a match pays for its two ends separately, solve the two ends separately.**

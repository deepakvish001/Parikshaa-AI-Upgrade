## Problem

**Choose at most one way for each mission so the points are the most within T minutes.**

```text
Input      Output
4 10       18
2 3 5 9
3 4 6 10
4 5 7 14
1 1 2 2
```

Mission 3 done fully uses 7 minutes and gives 14. The 3 minutes left fit the quick clear of mission 2, worth 4. Total 18.

## Understand The Problem

- One mission gives at most one of its two rewards.
- Time left over is wasted, so filling it matters.
- Points may pass the range of `int`.

> **Note:** It is like partial score in a test: a quick part now or the full part later.

## Coming Up With The Solution

### Example 1: three missions and ten minutes

Missions `(6,66,7,67)`, `(5,50,9,51)` and `(5,50,8,51)`, written as `(a,p,b,q)`, with T = 10. The best rate is the quick clear of the first, 11 points a minute. It leaves 4 idle minutes and only 66 points. The quick clears of the other two use all 10 minutes and give 100.

**Why this example?** It shows that a rate rule is only a guess and the table must compare budgets.

### Brute force

Try skip, quick and full for every mission. 200 missions give 3 to the power 200 choices. It only passes the tiny tests.

### Optimal

`best[t]` is the most points within `t` minutes. Add one mission at a time. Going from large `t` to small means `best[t - cost]` still belongs to the earlier missions, so the same mission is never used twice. Both options are checked in the same step.

## Writing The Solution

Read the input, call `bestScore`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:game-mission-time-budget-run]]

The time complexity is O(n · T) and the extra space is O(T).

Common mistake: doing the quick loop and then the full loop on the same array, which allows both.

**A choice of one among a few options per item is the knapsack with groups.**

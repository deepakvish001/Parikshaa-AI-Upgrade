## Problem

**Turn one round-the-clock plan into another at the least payment, once freely and once without crossing midnight.**

```text
Input        Output
2            90 21375
2 1440 2 5   60 120
1430 5
3 0
0 3
3 100 1 1
10 50 90
2 0 0
0 1 1
```

Over midnight the three people start only 15 minutes later, which costs 90. The road without midnight is 1425 minutes long and the dearer direction too.

## Understand The Problem

- People are alike, so only the number passing each gap matters.
- Later and earlier have different prices.
- The gap from the last time over midnight to the first has minutes too.

> **Note:** Without crossing there is no choice at all: the running sum of old minus new is the number that must pass each gap.

## Coming Up With The Solution

### Example 1: a ring of three

Day 12, times 0, 4, 10, old 0 0 3, new 3 0 0, both prices 1. The running differences are -3, -3, 0 with gaps 4, 6, 2. Without crossing the cost is 3 · 4 + 3 · 6 = 30. Let 3 cross midnight going later: the counts become 0, 0, 3 and the cost is 3 · 2 = 6.

**Why this example?** All three gaps change by the same 3, and the short gap pays instead of the two long ones.

### Brute force

Give each old start to each new start in every possible way. Already 15 people have more than a trillion ways. Trying each possible crossing number over all gaps is 50,000 · 50,000 steps.

### Optimal

Let c people cross midnight. Every gap's count is its running difference plus c, and its cost is a V with two different arms, scaled by the minutes of the gap. A sum of such Vs is lowest at one of their corners. Moving c by one changes the cost by `later` for the minutes with counts above zero and by `earlier` for the rest. The balance is where a share `later / (later + earlier)` of all minutes lies at or below. Sort the differences, add up the minutes and stop there.

## Writing The Solution

Read the input, call `least_shift_cost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Taking the plain median. It is right only when both prices are equal and all gaps have the same length.

**On a ring one number is free, and sorting tells you its best value.**
